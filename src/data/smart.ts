import type { CowCoat } from '@/components/scene'

/* Content for the Smart farm page. All readings are sample data. */

export type BellPart = {
  id: string
  name: string
  text: string
  side: 'left' | 'right'
  /** Where the label sits, as a share of the diagram's height (0 top, 1 bottom). */
  at: number
}

export const bellParts: BellPart[] = [
  {
    id: 'radio',
    name: 'Long-range radio',
    text: 'Sends her readings to the farm office every 15 minutes, from up to 2 km away.',
    side: 'left',
    at: 60 / 360,
  },
  {
    id: 'solar',
    name: 'Solar strip',
    text: 'Keeps the battery topped up. One battery lasts about five years.',
    side: 'left',
    at: 170 / 360,
  },
  {
    id: 'microphone',
    name: 'Chewing microphone',
    text: 'Listens for cud chewing, the surest early sign of how a cow feels.',
    side: 'left',
    at: 280 / 360,
  },
  {
    id: 'motion',
    name: 'Motion sensor',
    text: 'Counts her steps and how long she lies down to rest.',
    side: 'right',
    at: 60 / 360,
  },
  {
    id: 'temperature',
    name: 'Temperature sensor',
    text: 'Reads her skin every 10 minutes. A fever shows up a day before she looks unwell.',
    side: 'right',
    at: 170 / 360,
  },
  {
    id: 'bell',
    name: 'The brass bell',
    text: 'Still rings, so we hear the herd coming in for milking.',
    side: 'right',
    at: 280 / 360,
  },
]

export type AlertMessage = {
  /** Minutes after midnight. */
  at: number
  from: string
  text: string
}

export type MonitoredCow = {
  id: string
  name: string
  tag: string
  coat: CowCoat
  /** Chewing minutes in each hour of the last day, from 6 AM yesterday to 6 AM today. */
  chewing: number[]
  /** Her normal chewing minutes an hour, from her last 30 days. */
  usual: number
  steps: number
  lyingHours: number
  temperature: number
  alert?: AlertMessage[]
}

/** The first hour in each cow's chewing list: 6 AM yesterday. */
export const CHART_START_HOUR = 6

export const monitoredCows: MonitoredCow[] = [
  {
    id: 'moti',
    name: 'Moti',
    tag: 'Cow 047',
    coat: 'holstein',
    chewing: [
      24, 20, 18, 22, 26, 28, 24, 22, 26, 30, 32, 34, 36, 38, 36, 34, 34, 34, 16, 14, 12, 15, 18,
      21,
    ],
    usual: 30,
    steps: 2140,
    lyingHours: 9.5,
    temperature: 38.9,
    alert: [
      {
        at: 130,
        from: 'Collar 047',
        text: 'Moti has chewed much less than usual since midnight.',
      },
      { at: 134, from: 'Dr. Meera Iyer', text: 'Seen. I’ll check on her at first light.' },
      {
        at: 380,
        from: 'Dr. Meera Iyer',
        text: 'Mild bloat, treated. Her milk is kept out of today’s batches while she recovers.',
      },
    ],
  },
  {
    id: 'daisy',
    name: 'Daisy',
    tag: 'Cow 012',
    coat: 'holstein',
    chewing: [
      22, 18, 20, 24, 26, 28, 26, 24, 28, 30, 32, 36, 38, 40, 38, 36, 38, 40, 42, 40, 38, 36, 34,
      30,
    ],
    usual: 31,
    steps: 3380,
    lyingHours: 12,
    temperature: 38.5,
  },
  {
    id: 'lakshmi',
    name: 'Lakshmi',
    tag: 'Cow 101',
    coat: 'sahiwal',
    chewing: [
      26, 22, 20, 24, 28, 30, 28, 26, 30, 32, 34, 36, 38, 40, 40, 38, 40, 42, 40, 38, 36, 36, 32,
      28,
    ],
    usual: 33,
    steps: 4120,
    lyingHours: 11.5,
    temperature: 38.4,
  },
]

export function totalMinutes(values: number[]) {
  return values.reduce((sum, value) => sum + value, 0)
}

export function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60)
  const rest = Math.round(minutes % 60)
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`
}

/**
 * How much less a cow chewed than usual from midnight to 6 AM, as a whole
 * percentage. 0 if she chewed as much as usual or more.
 */
export function overnightDrop(cow: MonitoredCow) {
  const midnightIndex = 24 - CHART_START_HOUR
  const overnight = cow.chewing.slice(midnightIndex)
  const average = totalMinutes(overnight) / overnight.length
  return Math.max(0, Math.round((1 - average / cow.usual) * 100))
}

/** Clock label for an hour of the chart: 0 is 6 AM yesterday. */
export function hourLabel(index: number) {
  const hour = (CHART_START_HOUR + index) % 24
  const hour12 = ((hour + 11) % 12) + 1
  return `${hour12} ${hour < 12 ? 'AM' : 'PM'}`
}

export const sensorMilking = [
  {
    title: 'Knows who is walking in',
    text: 'Each stall reads the cow’s collar as she steps in, and sets itself for her.',
  },
  {
    title: 'Measures every quarter',
    text: 'Milk from each of the four teats is weighed and checked on its own.',
  },
  {
    title: 'Spots trouble early',
    text: 'If the milk’s conductivity rises, a sign of infection, that milk is sent away from the tank before it can mix in.',
  },
  {
    title: 'Two robot stalls',
    text: 'Some cows prefer to come in by themselves, any time of day. Two robotic stalls let them.',
  },
]

export type LoopStep = { id: string; title: string; text: string }

export const farmLoop: LoopStep[] = [
  { id: 'herd', title: 'The herd', text: '120 cows give milk, and about 3 tonnes of dung a day.' },
  {
    id: 'biogas',
    title: 'Biogas plant',
    text: 'The dung makes 40 m³ of gas a day, which heats the dairy plant’s boiler.',
  },
  { id: 'slurry', title: 'Slurry', text: 'What’s left over is a rich fertiliser for the fields.' },
  { id: 'fields', title: 'Fodder fields', text: 'Maize, napier grass and lucerne grow on it.' },
  { id: 'feed', title: 'Feed', text: 'And they become the herd’s feed, so the loop starts again.' },
]
