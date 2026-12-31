/**
 * The home page farm tour: one morning from milking to doorstep.
 * Each stage is one wide scene; `minutes` is the clock time (minutes after midnight)
 * shown while that scene is in the middle of the screen. Sample content.
 */
export type TourStageId = 'bells' | 'milking' | 'chilling' | 'grazing' | 'vans' | 'city' | 'door'

export type TourStage = {
  id: TourStageId
  minutes: number
  title: string
  text: string
  /** Sky colours at this time of the morning */
  skyTop: string
  skyBottom: string
  /** How dark the scene still is, 0 to 1 */
  night: number
}

export const tourStages: TourStage[] = [
  {
    id: 'bells',
    minutes: 4 * 60,
    title: 'The bells start ringing',
    text: 'At 4 AM the herd walks from the sheds to the milking hall. You hear them before you see them.',
    skyTop: '#151d36',
    skyBottom: '#2f3d66',
    night: 0.42,
  },
  {
    id: 'milking',
    minutes: 4 * 60 + 30,
    title: 'Milking, one cow at a time',
    text: 'Machines milk each cow gently in about eight minutes. The vet checks every cow’s health reading as she comes in.',
    skyTop: '#1d2848',
    skyBottom: '#4b5c8c',
    night: 0.3,
  },
  {
    id: 'chilling',
    minutes: 5 * 60,
    title: 'Chilled, tested, packed',
    text: 'The milk is cooled to 4°C straight away, tested in our lab and sealed in pouches by 5.',
    skyTop: '#3a4f80',
    skyBottom: '#d9bf8f',
    night: 0.12,
  },
  {
    id: 'grazing',
    minutes: 5 * 60 + 30,
    title: 'The herd heads out to graze',
    text: 'After milking, the cows get fresh fodder, clean water from the pond and the open field.',
    skyTop: '#7fa7c9',
    skyBottom: '#f0dfbb',
    night: 0,
  },
  {
    id: 'vans',
    minutes: 6 * 60,
    title: 'Vans leave for the city',
    text: 'Six chilled electric vans set off on their routes at 6.',
    skyTop: '#a6c7de',
    skyBottom: '#f1e9d6',
    night: 0,
  },
  {
    id: 'city',
    minutes: 6 * 60 + 30,
    title: 'Into the city, still cold',
    text: 'The vans reach the first streets as the shops open. Each van sends its temperature and location back to the farm every minute.',
    skyTop: '#b5d2e5',
    skyBottom: '#f0eee2',
    night: 0,
  },
  {
    id: 'door',
    minutes: 7 * 60,
    title: 'At your door by 7',
    text: 'Your milk arrives about three hours after milking.',
    skyTop: '#c4dceb',
    skyBottom: '#eef5f8',
    night: 0,
  },
]

/** 270 -> "4:30 AM" */
export function formatClock(minutes: number) {
  const hours = Math.floor(minutes / 60) % 24
  const mins = Math.round(minutes % 60)
  const hours12 = ((hours + 11) % 12) + 1
  return `${hours12}:${String(mins).padStart(2, '0')} ${hours < 12 ? 'AM' : 'PM'}`
}

/**
 * Clock time for a position along the tour, where 0 is the first stage's centre
 * and 1 the second's. Rounded to 5 minutes so the clock ticks, not spins.
 */
export function minutesAt(position: number) {
  const last = tourStages.length - 1
  const clamped = Math.min(Math.max(position, 0), last)
  const index = Math.min(Math.floor(clamped), last - 1)
  const from = tourStages[index].minutes
  const to = tourStages[index + 1].minutes
  const exact = from + (to - from) * (clamped - index)
  return Math.round(exact / 5) * 5
}
