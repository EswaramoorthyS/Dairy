/*
 * Sample numbers for the "This morning on the farm" board on the home page.
 * The site is front end only, so these are fixed example values.
 */

export const herd = { total: 120, milked: 118 }

export type Reading = {
  id: string
  label: string
  value: number
  /** Digits after the decimal point. */
  decimals?: number
  unit: string
  note: string
}

export const readings: Reading[] = [
  {
    id: 'cows',
    label: 'Cows milked',
    value: herd.milked,
    unit: `of ${herd.total}`,
    note: 'Two are resting today on the vet’s advice.',
  },
  {
    id: 'litres',
    label: 'Milk in the tank',
    value: 1794,
    unit: 'litres',
    note: 'Every batch is tested for fat and freshness before packing.',
  },
  {
    id: 'temperature',
    label: 'Tank temperature',
    value: 3.8,
    decimals: 1,
    unit: '°C',
    note: 'Milk is chilled within two minutes of leaving the cow.',
  },
  {
    id: 'health',
    label: 'Health checks',
    value: herd.total,
    unit: 'cows',
    note: 'Our vet reviews every cow’s collar readings each morning.',
  },
]

export type VanRun = {
  id: string
  route: string
  /** Departure time, in minutes after midnight. */
  departed: number
  homes: number
  reached: number
}

export const vanRuns: VanRun[] = [
  { id: 'HB-01', route: 'Lakeside', departed: 360, homes: 64, reached: 64 },
  { id: 'HB-02', route: 'Old Town', departed: 360, homes: 58, reached: 58 },
  { id: 'HB-03', route: 'Hillview', departed: 365, homes: 71, reached: 59 },
  { id: 'HB-04', route: 'Riverside', departed: 365, homes: 66, reached: 47 },
  { id: 'HB-05', route: 'Market Road', departed: 370, homes: 52, reached: 52 },
  { id: 'HB-06', route: 'University', departed: 370, homes: 69, reached: 31 },
]

export function vanStatus(run: VanRun) {
  return run.reached >= run.homes ? 'Delivered' : 'On the way'
}

/** Share of the route's homes reached so far, from 0 to 1. */
export function vanProgress(run: VanRun) {
  return run.homes === 0 ? 0 : Math.min(run.reached / run.homes, 1)
}
