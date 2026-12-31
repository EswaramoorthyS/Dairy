import type { CowCoat } from '@/components/scene'

/* Content for The farm page. All of it is sample content. */

export type FarmPlace = {
  id: string
  name: string
  /** Pin position on the farm map, in map units (the map is 800 x 500). */
  x: number
  y: number
  text: string
  facts: string[]
}

export const farmPlaces: FarmPlace[] = [
  {
    id: 'barns',
    name: 'Cow barns',
    x: 362,
    y: 214,
    text: 'Two open barns with sand beds, fans and water troughs. Each cow has her own stall and walks out to the pasture when she likes.',
    facts: ['120 stalls', 'Cleaned three times a day'],
  },
  {
    id: 'milking-hall',
    name: 'Milking hall',
    x: 482,
    y: 192,
    text: 'Twelve milking points. Cows come in at 4 in the morning and 4 in the afternoon, a few at a time.',
    facts: ['12 milking points', 'About 8 minutes a cow'],
  },
  {
    id: 'dairy-plant',
    name: 'Dairy plant',
    x: 488,
    y: 284,
    text: 'Chilling, testing, pasteurising and packing, all at the end of a 50-metre steel pipe from the milking hall.',
    facts: ['Two 2,000-litre chilling tanks', 'Packs 1,800 litres a day'],
  },
  {
    id: 'fields',
    name: 'Fodder fields',
    x: 140,
    y: 104,
    text: 'Maize, napier grass and lucerne, grown here so most of what our cows eat comes from this land.',
    facts: ['22 acres of fodder', 'Cut fresh every morning'],
  },
  {
    id: 'ponds',
    name: 'Ponds',
    x: 196,
    y: 246,
    text: 'A rain-fed drinking pond for the herd, and a reed-bed pond that cleans the wash water so it can water the fields again.',
    facts: ['Two ponds', '7 in 10 litres of water reused'],
  },
  {
    id: 'solar',
    name: 'Solar field',
    x: 668,
    y: 214,
    text: 'Panels on the barn roofs and a small solar field power the milking machines, the chillers and the packing line.',
    facts: ['180 kW of panels', 'Six in ten units of our power'],
  },
  {
    id: 'biogas',
    name: 'Biogas plant',
    x: 336,
    y: 352,
    text: 'Dung from the barns goes into a sealed digester. The gas heats the dairy plant’s boiler and what is left feeds the fields.',
    facts: ['40 m³ of gas a day', 'No dung heaps, no smell'],
  },
  {
    id: 'pasture',
    name: 'Grazing pasture',
    x: 668,
    y: 404,
    text: 'Open grass where the herd spends the late morning, with shade trees and a path down to the pond.',
    facts: ['8 acres', 'Out from 11 AM to 3 PM'],
  },
  {
    id: 'shop',
    name: 'Farm shop',
    x: 470,
    y: 436,
    text: 'By the gate. Buy milk, curd, paneer and ghee made that morning, and start a farm visit here.',
    facts: ['Open every day, 6 AM to 8 PM', 'Visits on weekends'],
  },
]

export const breeds: Array<{ coat: CowCoat; name: string; count: number }> = [
  { coat: 'holstein', name: 'Holstein Friesian', count: 72 },
  { coat: 'jersey', name: 'Jersey', count: 30 },
  { coat: 'sahiwal', name: 'Sahiwal', count: 18 },
]

export type HerdCow = {
  id: string
  name: string
  coat: CowCoat
  age: number
  litres: number
  bell: boolean
  pose: 'stand' | 'graze'
  about: string
}

export const herdCows: HerdCow[] = [
  {
    id: 'lakshmi',
    name: 'Lakshmi',
    coat: 'sahiwal',
    age: 7,
    litres: 12,
    bell: true,
    pose: 'stand',
    about: 'The leader of the herd. When she walks to the pond at 11, the others follow.',
  },
  {
    id: 'daisy',
    name: 'Daisy',
    coat: 'holstein',
    age: 4,
    litres: 28,
    bell: true,
    pose: 'graze',
    about: 'Always first in the queue for milking, and first to the fresh feed after it.',
  },
  {
    id: 'gauri',
    name: 'Gauri',
    coat: 'jersey',
    age: 5,
    litres: 18,
    bell: false,
    pose: 'stand',
    about: 'Gives the creamiest milk on the farm, often over 5% fat.',
  },
  {
    id: 'moti',
    name: 'Moti',
    coat: 'holstein',
    age: 6,
    litres: 25,
    bell: true,
    pose: 'stand',
    about: 'Likes her neck scratched and the corner stall under the big fan.',
  },
  {
    id: 'champa',
    name: 'Champa',
    coat: 'sahiwal',
    age: 3,
    litres: 10,
    bell: false,
    pose: 'graze',
    about: 'Our youngest milker. She had her first calf in October.',
  },
  {
    id: 'bella',
    name: 'Bella',
    coat: 'jersey',
    age: 9,
    litres: 14,
    bell: true,
    pose: 'graze',
    about: 'The oldest cow on the farm and the calmest. New calves stay close to her.',
  },
]

export function breedName(coat: CowCoat) {
  return breeds.find((breed) => breed.coat === coat)?.name ?? coat
}

export type TeamRole = {
  id: string
  role: string
  people: string
  text: string
  /** Who stands in the group picture for this role. */
  figures: Array<'pitchfork' | 'can' | 'worker' | 'vet'>
}

export const team: TeamRole[] = [
  {
    id: 'herd',
    role: 'Herd team',
    people: '6 people',
    text: 'Feed, fresh bedding, and walking the herd out to pasture and back.',
    figures: ['pitchfork', 'worker', 'pitchfork'],
  },
  {
    id: 'milking',
    role: 'Milking team',
    people: '4 people',
    text: 'Run both milkings and wash the hall down after each one.',
    figures: ['can', 'can'],
  },
  {
    id: 'vet',
    role: 'Dr. Meera Iyer, our vet',
    people: 'On the farm every day',
    text: 'Reads every cow’s collar data at dawn and does her rounds at 7:30.',
    figures: ['vet'],
  },
  {
    id: 'plant',
    role: 'Plant and lab',
    people: '3 people',
    text: 'Test, pasteurise and pack each batch, and sign it off before the vans load.',
    figures: ['worker', 'worker'],
  },
]

export type CareStep = {
  /** Minutes after midnight. */
  minutes: number
  title: string
  text: string
}

export const careDay: CareStep[] = [
  {
    minutes: 240,
    title: 'Morning milking',
    text: 'The bells start ringing as the cows walk to the hall.',
  },
  {
    minutes: 360,
    title: 'Fresh feed',
    text: 'Maize silage, chopped napier grass and a mineral mix, weighed for each group.',
  },
  {
    minutes: 450,
    title: 'Vet rounds',
    text: 'Dr. Iyer checks any cow her collar has flagged overnight.',
  },
  {
    minutes: 540,
    title: 'Barns cleaned',
    text: 'Floors scraped and washed, sand beds topped up, troughs scrubbed.',
  },
  {
    minutes: 660,
    title: 'Out to pasture',
    text: 'Grazing, a walk to the pond and a rest under the trees.',
  },
  {
    minutes: 900,
    title: 'Back in the shade',
    text: 'The herd comes in before the hottest hour. Second feed.',
  },
  {
    minutes: 960,
    title: 'Evening milking',
    text: 'The afternoon milk goes to curd, paneer and ghee.',
  },
  {
    minutes: 1260,
    title: 'Lights down',
    text: 'Barn lights are dimmed and the farm goes quiet until 4.',
  },
]

export type LandUseId = 'fodder' | 'pasture' | 'buildings' | 'solar' | 'trees' | 'ponds'

export type LandUse = {
  id: LandUseId
  name: string
  acres: number
  text: string
}

/** How the farm's 40 acres are used, largest first. The acres add up to site.facts.acres. */
export const landUse: LandUse[] = [
  {
    id: 'fodder',
    name: 'Fodder fields',
    acres: 22,
    text: 'Maize, napier grass and lucerne, so most of the herd’s feed grows here.',
  },
  {
    id: 'pasture',
    name: 'Grazing pasture',
    acres: 8,
    text: 'Open grass with shade trees, where the herd spends the late morning.',
  },
  {
    id: 'buildings',
    name: 'Barns and dairy',
    acres: 4,
    text: 'Two barns, the milking hall, the dairy plant and the farm shop.',
  },
  {
    id: 'solar',
    name: 'Solar field',
    acres: 2,
    text: 'Panels that run the milking machines, the chillers and the packing line.',
  },
  {
    id: 'trees',
    name: 'Trees and hedges',
    acres: 2,
    text: 'A green boundary that gives shade and shelters birds and bees.',
  },
  {
    id: 'ponds',
    name: 'Ponds and reed beds',
    acres: 2,
    text: 'Drinking water for the herd, and a reed bed that cleans the wash water.',
  },
]

export const landCare: Array<{ title: string; text: string }> = [
  {
    title: 'The fields take turns',
    text: 'Maize, lucerne and napier move round the fields each year. The soil gets a rest, and lucerne puts nitrogen back into it.',
  },
  {
    title: 'No chemical sprays',
    text: 'Weeds are pulled by hand and cut by machine, so the fodder, and the milk, stay free of sprays.',
  },
  {
    title: '1,200 trees on the boundary',
    text: 'Neem, mango and jamun trees give the herd shade and stop the monsoon rain washing the soil away.',
  },
]

export type Season = {
  id: 'summer' | 'monsoon' | 'harvest' | 'winter'
  name: string
  /** The months, written out */
  months: string
  /** Month numbers, 0 for January, in calendar order within the season */
  monthNumbers: number[]
  land: string
  milk: string
}

/** The farm year, from the first heat in March. Sample content. */
export const seasons: Season[] = [
  {
    id: 'summer',
    name: 'Summer',
    months: 'March to May',
    monthNumbers: [2, 3, 4],
    land: 'The herd grazes early, before the heat. Fans and misters keep the barns cool, and the fields are watered from the ponds at night.',
    milk: 'A cow drinks up to 100 litres of water a day now. Milk dips a little in the heat.',
  },
  {
    id: 'monsoon',
    name: 'Monsoon',
    months: 'June to September',
    monthNumbers: [5, 6, 7, 8],
    land: 'Rain refills both ponds and the napier grass grows fast. When the pasture is wet, the cows stay closer to the barns.',
    milk: 'Fresh green fodder every day gives the cream a deeper yellow colour.',
  },
  {
    id: 'harvest',
    name: 'After the rains',
    months: 'October and November',
    monthNumbers: [9, 10],
    land: 'The maize is cut and packed into silage pits, enough to feed the herd for the whole year.',
    milk: 'Next summer’s feed is made now, so the milk tastes the same in May as it does today.',
  },
  {
    id: 'winter',
    name: 'Winter',
    months: 'December to February',
    monthNumbers: [11, 0, 1],
    land: 'Lucerne is sown in the rested fields and most calves are born. Mornings are misty and the barns stay snug.',
    milk: 'Cows milk best in the cool, and the milk is at its richest.',
  },
]
