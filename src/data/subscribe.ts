import { dairyProducts, findProduct, isMilk, milks, type Milk } from './products'

/*
 * Delivery areas, plan pricing, visit slots and form checks for the Subscribe page.
 * The site is front end only: nothing here is sent anywhere.
 */

export type DeliveryArea = {
  route: string
  van: string
  /** Usual latest arrival, minutes after midnight. */
  arrivesBy: number
  pincodes: string[]
}

export const deliveryAreas: DeliveryArea[] = [
  { route: 'Old Town', van: 'HB-02', arrivesBy: 380, pincodes: ['600001', '600002', '600003'] },
  { route: 'Lakeside', van: 'HB-01', arrivesBy: 390, pincodes: ['600010', '600011', '600012'] },
  { route: 'Hillview', van: 'HB-03', arrivesBy: 400, pincodes: ['600020', '600021', '600022'] },
  { route: 'Riverside', van: 'HB-04', arrivesBy: 405, pincodes: ['600030', '600031'] },
  { route: 'Market Road', van: 'HB-05', arrivesBy: 395, pincodes: ['600040', '600041'] },
  { route: 'University', van: 'HB-06', arrivesBy: 410, pincodes: ['600050', '600051', '600052'] },
]

/** Accepts "600017", "600 017" or " 600-017 ". Returns the six digits, or null. */
export function normalisePincode(input: string) {
  const digits = input.replace(/[\s-]/g, '')
  return /^[1-9]\d{5}$/.test(digits) ? digits : null
}

/** Shows a pincode the way it's printed on letters: 600 017. */
export function formatPincode(pincode: string) {
  return `${pincode.slice(0, 3)} ${pincode.slice(3)}`
}

export type PincodeResult =
  | { status: 'empty' }
  | { status: 'invalid' }
  | { status: 'covered'; pincode: string; area: DeliveryArea }
  | { status: 'not-covered'; pincode: string }

export function checkPincode(input: string): PincodeResult {
  if (!input.trim()) return { status: 'empty' }
  const pincode = normalisePincode(input)
  if (!pincode) return { status: 'invalid' }
  const area = deliveryAreas.find((item) => item.pincodes.includes(pincode))
  return area ? { status: 'covered', pincode, area } : { status: 'not-covered', pincode }
}

export function pincodeError(result: PincodeResult) {
  if (result.status === 'empty') return 'Enter your pincode.'
  if (result.status === 'invalid') return 'Enter a pincode with 6 numbers, like 600 020.'
  return null
}

/* ---------- Milk plan ---------- */

export const litreOptions = [0.5, 1, 1.5, 2, 3]

export type Frequency = 'daily' | 'alternate' | 'weekdays' | 'weekends'

export const frequencies: Array<{
  id: Frequency
  label: string
  /** How it reads mid-sentence: "1 litre of toned milk, every other day". */
  phrase: string
  perMonth: number
}> = [
  { id: 'daily', label: 'Every day', phrase: 'every day', perMonth: 30 },
  { id: 'alternate', label: 'Every other day', phrase: 'every other day', perMonth: 15 },
  { id: 'weekdays', label: 'Monday to Friday', phrase: 'Monday to Friday', perMonth: 22 },
  {
    id: 'weekends',
    label: 'Saturday and Sunday',
    phrase: 'on Saturdays and Sundays',
    perMonth: 8,
  },
]

/** Extras that come once a week with the milk. */
export const weeklyExtras = dairyProducts.map((product) => ({
  id: product.id,
  name: product.name,
  size: product.sizes[0].label,
  price: product.sizes[0].price,
}))

export function formatLitres(litres: number) {
  if (litres === 0.5) return '500 ml'
  return `${litres} ${litres === 1 ? 'litre' : 'litres'}`
}

/**
 * The pouches that make up a day's milk, using 1-litre pouches where possible
 * (they cost less per litre) and a 500 ml pouch for any half litre.
 */
export function dailyPouches(milk: Milk, litres: number) {
  const half = milk.sizes.find((size) => size.label === '500 ml')
  const litre = milk.sizes.find((size) => size.label === '1 litre')
  const wholeLitres = Math.floor(litres)
  const halves = Math.round((litres - wholeLitres) * 2)
  const pouches: Array<{ label: string; count: number; price: number }> = []
  if (wholeLitres > 0 && litre)
    pouches.push({ label: litre.label, count: wholeLitres, price: litre.price })
  if (halves > 0 && half) pouches.push({ label: half.label, count: halves, price: half.price })
  const price = pouches.reduce((sum, pouch) => sum + pouch.count * pouch.price, 0)
  return { pouches, price }
}

export type PlanChoice = {
  milkId: Milk['id']
  litres: number
  frequency: Frequency
  extras: string[]
}

export const WEEKS_PER_MONTH = 4

export const defaultPlan: PlanChoice = {
  milkId: 'full-cream',
  litres: 1,
  frequency: 'daily',
  extras: [],
}

/**
 * The starting plan when someone arrives from a product's button
 * (/subscribe?add=curd): a milk becomes the chosen milk, anything else a weekly extra.
 */
export function planFromProduct(productId: string | null) {
  const product = productId ? findProduct(productId) : undefined
  if (!product) return { plan: defaultPlan, added: undefined }
  const plan: PlanChoice = isMilk(product)
    ? { ...defaultPlan, milkId: product.id }
    : { ...defaultPlan, extras: [product.id] }
  return { plan, added: product }
}

/** Price of one delivery and a rough monthly total, in rupees. */
export function planPrice(choice: PlanChoice) {
  const milk = milks.find((item) => item.id === choice.milkId) ?? milks[0]
  const { pouches, price: perDelivery } = dailyPouches(milk, choice.litres)
  const deliveries = frequencies.find((item) => item.id === choice.frequency)?.perMonth ?? 30
  const extrasPerWeek = weeklyExtras
    .filter((extra) => choice.extras.includes(extra.id))
    .reduce((sum, extra) => sum + extra.price, 0)
  return {
    milk,
    pouches,
    perDelivery,
    extrasPerWeek,
    perMonth: perDelivery * deliveries + extrasPerWeek * WEEKS_PER_MONTH,
  }
}

/* ---------- Dates ---------- */

export function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function addDays(date: Date, days: number) {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

/** yyyy-mm-dd in local time, for <input type="date">. */
export function toInputDate(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function fromInputDate(value: string) {
  const [year, month, day] = value.split('-').map(Number)
  return year && month && day ? new Date(year, month - 1, day) : null
}

export function formatDay(date: Date) {
  return date.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })
}

/** The next weekend days (Saturdays and Sundays) after the given date. */
export function upcomingWeekendDays(from: Date, count: number) {
  const days: Date[] = []
  let day = addDays(from, 1)
  while (days.length < count) {
    if (day.getDay() === 0 || day.getDay() === 6) days.push(day)
    day = addDays(day, 1)
  }
  return days
}

export const visitSlots = [
  { id: '7', label: '7:00 AM', note: 'See the cows come back from milking' },
  { id: '8', label: '8:00 AM', note: 'Watch the feeding' },
  { id: '9', label: '9:00 AM', note: 'Tour the dairy plant' },
  { id: '10', label: '10:00 AM', note: 'Walk out to the pasture' },
]

/* ---------- Form checks ---------- */

/** Accepts 10-digit Indian mobile numbers, with or without +91 or a leading 0. */
export function normalisePhone(input: string) {
  const digits = input.replace(/[\s()-]/g, '').replace(/^(\+91|91|0)(?=\d{10}$)/, '')
  return /^[6-9]\d{9}$/.test(digits) ? digits : null
}

export function isValidEmail(input: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.trim())
}

/** Shows a 10-digit mobile number in two groups: 98765 43210. */
export function formatPhone(digits: string) {
  return `${digits.slice(0, 5)} ${digits.slice(5)}`
}

export type FormErrors<Key extends string> = Partial<Record<Key, string>>

function phoneError(input: string) {
  if (!input.trim()) return 'Enter your mobile number.'
  if (!normalisePhone(input)) return 'Enter a 10-digit mobile number, like 98765 43210.'
  return undefined
}

function nameError(input: string) {
  return input.trim() ? undefined : 'Enter your name.'
}

/** Drops the keys with no message, so an empty object means the form is fine. */
function compact<Key extends string>(errors: Record<Key, string | undefined>): FormErrors<Key> {
  return Object.fromEntries(
    Object.entries(errors).filter(([, message]) => message),
  ) as FormErrors<Key>
}

export type PlanDetails = {
  name: string
  phone: string
  address: string
  pincode: string
  /** First delivery, yyyy-mm-dd. */
  start: string
}

/** How far ahead a plan can start. */
export const MAX_START_DAYS = 60

export function planErrors(details: PlanDetails, today: Date): FormErrors<keyof PlanDetails> {
  const tomorrow = addDays(startOfDay(today), 1)
  const latest = addDays(tomorrow, MAX_START_DAYS - 1)
  const start = fromInputDate(details.start)
  const pincode = checkPincode(details.pincode)

  let startError: string | undefined
  if (!details.start) startError = 'Choose the day of your first delivery.'
  else if (!start) startError = 'Enter the date as day, month and year.'
  else if (start < tomorrow)
    startError = `Deliveries can start from tomorrow, ${formatDay(tomorrow)}.`
  else if (start > latest) startError = `Choose a day in the next ${MAX_START_DAYS} days.`

  return compact({
    name: nameError(details.name),
    phone: phoneError(details.phone),
    address: details.address.trim() ? undefined : 'Enter your house number and street.',
    pincode:
      pincode.status === 'not-covered'
        ? `Our vans don’t reach ${formatPincode(pincode.pincode)} yet.`
        : (pincodeError(pincode) ?? undefined),
    start: startError,
  })
}

export type VisitDetails = {
  day: string
  slot: string
  adults: number
  children: number
  name: string
  phone: string
}

export const MAX_VISITORS = 10

export function visitErrors(details: VisitDetails): FormErrors<keyof VisitDetails> {
  return compact({
    day: details.day ? undefined : 'Choose a day.',
    slot: details.slot ? undefined : 'Choose a time.',
    adults: details.adults >= 1 ? undefined : 'Bring at least one adult.',
    children:
      details.adults + details.children > MAX_VISITORS
        ? `Groups are up to ${MAX_VISITORS} people. For bigger groups, send us a message.`
        : undefined,
    name: nameError(details.name),
    phone: phoneError(details.phone),
  })
}

export function formatVisitors(adults: number, children: number) {
  const people = [`${adults} ${adults === 1 ? 'adult' : 'adults'}`]
  if (children > 0) people.push(`${children} ${children === 1 ? 'child' : 'children'}`)
  return people.join(' and ')
}

export const contactTopics = [
  { id: 'deliveries', label: 'My deliveries' },
  { id: 'new-area', label: 'Delivering to my area' },
  { id: 'visits', label: 'Farm visits' },
  { id: 'shops', label: 'Selling our milk in my shop' },
  { id: 'other', label: 'Something else' },
]

export type ContactDetails = {
  name: string
  email: string
  topic: string
  message: string
}

export const MAX_MESSAGE = 1000

export function contactErrors(details: ContactDetails): FormErrors<keyof ContactDetails> {
  const message = details.message.trim()
  return compact({
    name: nameError(details.name),
    email: !details.email.trim()
      ? 'Enter your email address.'
      : isValidEmail(details.email)
        ? undefined
        : 'Enter an email address like name@example.com.',
    topic: details.topic ? undefined : 'Choose what your message is about.',
    message: !message
      ? 'Write your message.'
      : message.length > MAX_MESSAGE
        ? `Keep your message under ${MAX_MESSAGE.toLocaleString('en-IN')} characters.`
        : undefined,
  })
}
