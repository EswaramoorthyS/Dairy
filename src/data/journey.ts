/* The six steps from feed to front door, for the Farm to door page. Sample content. */

export type JourneyStepId = 'feed' | 'milking' | 'chilling' | 'testing' | 'packing' | 'vans'

export type JourneyStep = {
  id: JourneyStepId
  /** Minutes after midnight. */
  minutes: number
  title: string
  text: string
  facts: string[]
}

export const journeySteps: JourneyStep[] = [
  {
    id: 'feed',
    minutes: 225,
    title: 'Fresh feed from our own fields',
    text: 'The herd’s breakfast is cut the evening before: maize silage, napier grass and lucerne, with a mineral mix. Good milk starts with good feed.',
    facts: ['22 acres of fodder', 'About 40 kg of feed per cow a day'],
  },
  {
    id: 'milking',
    minutes: 240,
    title: 'Milking machines, gentle and clean',
    text: 'Each cow is cleaned before the cups go on. The machine milks with a soft pulse and lets go on its own when she is done.',
    facts: ['About 8 minutes a cow', 'Milk never meets the open air'],
  },
  {
    id: 'chilling',
    minutes: 250,
    title: 'Down to 4 °C in two minutes',
    text: 'The milk runs through a steel pipe and a plate cooler into the bulk tank. Chilling it fast keeps it fresh with nothing added.',
    facts: ['Held at 3.8 °C', 'Two 2,000-litre tanks'],
  },
  {
    id: 'testing',
    minutes: 270,
    title: 'Every batch tested before it moves',
    text: 'The lab checks a sample from each tank for fat, protein, freshness and antibiotics. A batch that fails never leaves the plant.',
    facts: ['7 checks a batch', 'Results in 12 minutes'],
  },
  {
    id: 'packing',
    minutes: 285,
    title: 'Pasteurised, packed and coded',
    text: 'Milk is heated to 72 °C for 15 seconds, cooled again and sealed in pouches. Each pouch is printed with a batch code you can trace.',
    facts: ['6,000 pouches an hour', 'A batch code on every pouch'],
  },
  {
    id: 'vans',
    minutes: 360,
    title: 'Out on six routes',
    text: 'Insulated electric vans leave from 6:00 and reach most doors by 7. The milk stays below 4 °C all the way.',
    facts: ['6 electric vans', '380 homes every morning'],
  },
]
