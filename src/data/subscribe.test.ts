import { describe, expect, it } from 'vitest'
import { dairyProducts, milks } from './products'
import {
  checkPincode,
  contactErrors,
  dailyPouches,
  formatLitres,
  formatPhone,
  formatPincode,
  formatVisitors,
  normalisePhone,
  isValidEmail,
  planErrors,
  planFromProduct,
  planPrice,
  toInputDate,
  fromInputDate,
  upcomingWeekendDays,
  visitErrors,
  type PlanDetails,
  type VisitDetails,
} from './subscribe'

const fullCream = milks.find((milk) => milk.id === 'full-cream')!

describe('checkPincode', () => {
  it('finds the van route for a covered pincode, however it is typed', () => {
    const result = checkPincode(' 600-020 ')
    expect(result.status).toBe('covered')
    if (result.status === 'covered') {
      expect(result.pincode).toBe('600020')
      expect(result.area).toMatchObject({ route: 'Hillview', van: 'HB-03' })
    }
  })

  it('tells apart empty, mistyped and uncovered pincodes', () => {
    expect(checkPincode('').status).toBe('empty')
    expect(checkPincode('60002').status).toBe('invalid')
    expect(checkPincode('060020').status).toBe('invalid')
    expect(checkPincode('600099')).toEqual({ status: 'not-covered', pincode: '600099' })
  })

  it('prints pincodes in two groups', () => {
    expect(formatPincode('600020')).toBe('600 020')
  })
})

describe('plan prices', () => {
  it('uses 1-litre pouches where it can, and a 500 ml pouch for the half', () => {
    expect(dailyPouches(fullCream, 1.5)).toEqual({
      pouches: [
        { label: '1 litre', count: 1, price: 70 },
        { label: '500 ml', count: 1, price: 36 },
      ],
      price: 106,
    })
    expect(dailyPouches(fullCream, 0.5).price).toBe(36)
    expect(dailyPouches(fullCream, 3).pouches).toEqual([{ label: '1 litre', count: 3, price: 70 }])
  })

  it('adds weekly extras to the monthly total', () => {
    // 1.5 litres daily is ₹106 × 30, plus curd and ghee (₹45 + ₹420) × 4 weeks
    const price = planPrice({
      milkId: 'full-cream',
      litres: 1.5,
      frequency: 'daily',
      extras: ['curd', 'ghee'],
    })
    expect(price.perDelivery).toBe(106)
    expect(price.extrasPerWeek).toBe(465)
    expect(price.perMonth).toBe(106 * 30 + 465 * 4)
  })

  it('counts fewer deliveries for less frequent plans', () => {
    const weekends = planPrice({ milkId: 'toned', litres: 1, frequency: 'weekends', extras: [] })
    expect(weekends.perMonth).toBe(58 * 8)
  })

  it('names amounts the way people say them', () => {
    expect(formatLitres(0.5)).toBe('500 ml')
    expect(formatLitres(1)).toBe('1 litre')
    expect(formatLitres(1.5)).toBe('1.5 litres')
  })
})

describe('planFromProduct', () => {
  it('starts with a milk from that milk’s button', () => {
    const { plan, added } = planFromProduct('a2')
    expect(plan.milkId).toBe('a2')
    expect(plan.extras).toEqual([])
    expect(added?.name).toBe('A2 Sahiwal milk')
  })

  it('adds a dairy product as a weekly extra', () => {
    const paneer = dairyProducts.find((product) => product.id === 'paneer')!
    const { plan, added } = planFromProduct('paneer')
    expect(plan.milkId).toBe('full-cream')
    expect(plan.extras).toEqual(['paneer'])
    expect(added).toBe(paneer)
  })

  it('ignores a missing or unknown product', () => {
    expect(planFromProduct(null).added).toBeUndefined()
    expect(planFromProduct('chocolate').added).toBeUndefined()
  })
})

describe('phone and email checks', () => {
  it.each([
    ['98765 43210', '9876543210'],
    ['+91 98765 43210', '9876543210'],
    ['919876543210', '9876543210'],
    ['09876543210', '9876543210'],
    ['(987) 654-3210', '9876543210'],
  ])('reads %s as a mobile number', (typed, digits) => {
    expect(normalisePhone(typed)).toBe(digits)
  })

  it.each(['', '12345', '5876543210', '98765432101'])('rejects %j', (typed) => {
    expect(normalisePhone(typed)).toBeNull()
  })

  it('shows mobile numbers in two groups of five', () => {
    expect(formatPhone('9876543210')).toBe('98765 43210')
  })

  it('accepts ordinary email addresses only', () => {
    expect(isValidEmail(' ravi@example.com ')).toBe(true)
    expect(isValidEmail('ravi@example')).toBe(false)
    expect(isValidEmail('ravi example.com')).toBe(false)
  })
})

describe('dates', () => {
  it('lists the next Saturdays and Sundays after today', () => {
    // Sunday 27 December 2026: today itself isn't offered
    const days = upcomingWeekendDays(new Date(2026, 11, 27), 4).map(toInputDate)
    expect(days).toEqual(['2027-01-02', '2027-01-03', '2027-01-09', '2027-01-10'])
  })

  it('reads dates from a date input in local time', () => {
    expect(fromInputDate('2026-12-28')).toEqual(new Date(2026, 11, 28))
    expect(fromInputDate('')).toBeNull()
  })
})

describe('form checks', () => {
  const today = new Date(2026, 11, 27, 15, 30)
  const goodPlan: PlanDetails = {
    name: 'Anita Rao',
    phone: '98765 43210',
    address: '12 Lake Street',
    pincode: '600 020',
    start: '2026-12-28',
  }

  it('accepts a complete plan starting tomorrow', () => {
    expect(planErrors(goodPlan, today)).toEqual({})
  })

  it('explains each problem with a plan', () => {
    expect(
      planErrors({ name: ' ', phone: '123', address: '', pincode: '600099', start: '' }, today),
    ).toEqual({
      name: 'Enter your name.',
      phone: 'Enter a 10-digit mobile number, like 98765 43210.',
      address: 'Enter your house number and street.',
      pincode: 'Our vans don’t reach 600 099 yet.',
      start: 'Choose the day of your first delivery.',
    })
  })

  it('only starts deliveries from tomorrow, up to 60 days ahead', () => {
    expect(planErrors({ ...goodPlan, start: '2026-12-27' }, today).start).toMatch(
      /^Deliveries can start from tomorrow/,
    )
    expect(planErrors({ ...goodPlan, start: '2027-02-25' }, today).start).toBeUndefined()
    expect(planErrors({ ...goodPlan, start: '2027-02-26' }, today).start).toBe(
      'Choose a day in the next 60 days.',
    )
  })

  it('keeps visit groups to 10 people', () => {
    const visit: VisitDetails = {
      day: '2027-01-02',
      slot: '8',
      adults: 2,
      children: 1,
      name: 'Ravi',
      phone: '9876543210',
    }
    expect(visitErrors(visit)).toEqual({})
    expect(visitErrors({ ...visit, adults: 4, children: 7 }).children).toMatch(/up to 10 people/)
    expect(visitErrors({ ...visit, name: '', phone: '' })).toEqual({
      name: 'Enter your name.',
      phone: 'Enter your mobile number.',
    })
  })

  it('describes the group in words', () => {
    expect(formatVisitors(1, 0)).toBe('1 adult')
    expect(formatVisitors(2, 1)).toBe('2 adults and 1 child')
    expect(formatVisitors(2, 3)).toBe('2 adults and 3 children')
  })

  it('checks the contact form', () => {
    const message = { name: 'Ravi', email: 'ravi@example.com', topic: 'other', message: 'Hello' }
    expect(contactErrors(message)).toEqual({})
    expect(contactErrors({ ...message, email: 'ravi@' }).email).toBe(
      'Enter an email address like name@example.com.',
    )
    expect(contactErrors({ ...message, message: 'x'.repeat(1001) }).message).toBe(
      'Keep your message under 1,000 characters.',
    )
  })
})
