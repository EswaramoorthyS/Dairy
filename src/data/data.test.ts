import { describe, expect, it } from 'vitest'
import { vanProgress, vanRuns, vanStatus } from './board'
import {
  allProducts,
  dairyProducts,
  findProduct,
  formatPrice,
  isMilk,
  milks,
  nameInSentence,
} from './products'
import { formatClock, minutesAt, tourStages } from './tour'

describe('formatClock', () => {
  it.each([
    [270, '4:30 AM'],
    [360, '6:00 AM'],
    [420, '7:00 AM'],
    [0, '12:00 AM'],
    [750, '12:30 PM'],
    [1305, '9:45 PM'],
  ])('shows %i minutes as %s', (minutes, clock) => {
    expect(formatClock(minutes)).toBe(clock)
  })
})

describe('minutesAt', () => {
  it('shows each stage’s own time at its centre', () => {
    tourStages.forEach((stage, index) => {
      expect(minutesAt(index)).toBe(stage.minutes)
    })
  })

  it('moves between stages in 5-minute steps', () => {
    // A quarter of the way from 4:00 (240) to 4:30 (270) is 247.5, which rounds to 250
    expect(minutesAt(0.25)).toBe(250)
    expect(minutesAt(4.5) % 5).toBe(0)
  })

  it('stays between the first and last stage times', () => {
    expect(minutesAt(-2)).toBe(tourStages[0].minutes)
    expect(minutesAt(99)).toBe(tourStages.at(-1)?.minutes)
  })
})

describe('van runs', () => {
  it('marks a van delivered only when every home on the route is reached', () => {
    expect(vanStatus({ id: 'x', route: 'x', departed: 360, homes: 10, reached: 10 })).toBe(
      'Delivered',
    )
    expect(vanStatus({ id: 'x', route: 'x', departed: 360, homes: 10, reached: 9 })).toBe(
      'On the way',
    )
  })

  it('keeps progress between 0 and 1', () => {
    expect(vanProgress({ id: 'x', route: 'x', departed: 360, homes: 0, reached: 0 })).toBe(0)
    expect(vanProgress({ id: 'x', route: 'x', departed: 360, homes: 10, reached: 12 })).toBe(1)
    expect(vanProgress({ id: 'x', route: 'x', departed: 360, homes: 4, reached: 1 })).toBe(0.25)
  })

  it('has six vans, matching the tour copy', () => {
    expect(vanRuns).toHaveLength(6)
  })
})

describe('products', () => {
  it('formats prices in rupees', () => {
    expect(formatPrice(36)).toBe('₹36')
  })

  it('has one product per milk pouch design', () => {
    expect(milks.map((milk) => milk.id)).toEqual(['full-cream', 'toned', 'a2', 'skimmed'])
  })

  it('formats prices in rupees with Indian digit grouping', () => {
    expect(formatPrice(1250)).toBe('₹1,250')
    expect(formatPrice(125000)).toBe('₹1,25,000')
  })

  it('has seven dairy products, each with a unique id and at least one size', () => {
    expect(dairyProducts).toHaveLength(7)
    expect(new Set(allProducts.map((product) => product.id)).size).toBe(allProducts.length)
    allProducts.forEach((product) => expect(product.sizes.length).toBeGreaterThan(0))
  })

  it('finds products by id and tells milk apart', () => {
    expect(findProduct('ghee')?.name).toBe('Cultured ghee')
    expect(isMilk(findProduct('toned')!)).toBe(true)
    expect(isMilk(findProduct('ghee')!)).toBe(false)
    expect(findProduct('chocolate')).toBeUndefined()
  })

  it('puts names in lower case mid-sentence, except codes like A2', () => {
    expect(nameInSentence('Full cream milk')).toBe('full cream milk')
    expect(nameInSentence('A2 Sahiwal milk')).toBe('A2 Sahiwal milk')
  })
})
