import type { MilkVariant } from '@/components/scene'

/*
 * "Trace your pack": sample batches a visitor can look up by the code on the
 * pouch's top seal. The site is front end only, so this is fixed sample data.
 */

export type Batch = {
  code: string
  milk: MilkVariant
  shed: string
  cows: number
  /** Times are minutes after midnight, this morning. */
  milkedAt: number
  chilledAt: number
  chilledTo: number
  testedAt: number
  fat: string
  protein: string
  packedAt: number
  line: number
  van: string
  route: string
  vanLeftAt: number
  vetCheck: string
}

export const batches: Batch[] = [
  {
    code: 'HB-0412-A1',
    milk: 'full-cream',
    shed: 'Shed A',
    cows: 40,
    milkedAt: 242,
    chilledAt: 251,
    chilledTo: 3.8,
    testedAt: 272,
    fat: '6.1%',
    protein: '3.3 g',
    packedAt: 286,
    line: 1,
    van: 'HB-01',
    route: 'Lakeside',
    vanLeftAt: 360,
    vetCheck: 'All 40 cows in Shed A were checked by Dr. Iyer yesterday at 7:30 AM.',
  },
  {
    code: 'HB-0412-B2',
    milk: 'toned',
    shed: 'Shed B',
    cows: 38,
    milkedAt: 248,
    chilledAt: 257,
    chilledTo: 3.9,
    testedAt: 275,
    fat: '3.0%',
    protein: '3.1 g',
    packedAt: 290,
    line: 2,
    van: 'HB-03',
    route: 'Hillview',
    vanLeftAt: 365,
    vetCheck:
      'Dr. Iyer checked Shed B yesterday at 7:45 AM. One cow is resting and was not milked.',
  },
  {
    code: 'HB-0412-S1',
    milk: 'a2',
    shed: 'Sahiwal shed',
    cows: 18,
    milkedAt: 255,
    chilledAt: 263,
    chilledTo: 3.7,
    testedAt: 278,
    fat: '4.6%',
    protein: '3.4 g',
    packedAt: 294,
    line: 3,
    van: 'HB-04',
    route: 'Riverside',
    vanLeftAt: 365,
    vetCheck: 'All 18 Sahiwal cows were checked by Dr. Iyer yesterday at 8:00 AM.',
  },
]

/** Sample codes to offer visitors who don't have a pouch to hand. */
export const sampleCodes = batches.map((batch) => batch.code)

export type TraceResult =
  | { status: 'found'; batch: Batch }
  | { status: 'empty' }
  | { status: 'invalid'; code: string }
  | { status: 'not-found'; code: string }

const CODE_PATTERN = /^HB-?(\d{4})-?([A-Z]\d)$/

/**
 * Turns what a visitor typed into a batch code like HB-0412-A1, accepting
 * lower case, spaces and missing dashes. Returns null if it isn't a code.
 */
export function normaliseCode(input: string) {
  const compact = input.toUpperCase().replace(/\s+/g, '')
  const match = CODE_PATTERN.exec(compact)
  return match ? `HB-${match[1]}-${match[2]}` : null
}

export function traceBatch(input: string): TraceResult {
  const typed = input.trim()
  if (!typed) return { status: 'empty' }
  const code = normaliseCode(typed)
  if (!code) return { status: 'invalid', code: typed }
  const batch = batches.find((item) => item.code === code)
  return batch ? { status: 'found', batch } : { status: 'not-found', code }
}

/** The error to show for a lookup that found nothing, or null when it worked. */
export function traceError(result: TraceResult) {
  switch (result.status) {
    case 'empty':
      return 'Type the batch code from the top seal of your pouch.'
    case 'invalid':
      return 'Batch codes look like HB-0412-A1: the letters HB, four numbers, then a letter and a number.'
    case 'not-found':
      return `We couldn’t find batch ${result.code}. Check the code on the top seal of the pouch and try again.`
    default:
      return null
  }
}
