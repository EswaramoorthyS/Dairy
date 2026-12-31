import type { DairyKind, MilkVariant } from '@/components/scene'

/*
 * Everything sold by the farm. Prices are sample values in rupees.
 * Each product's id is also its anchor on the Products page: /products#<id>.
 */

export type ProductSize = { label: string; price: number }

type ProductDetails = {
  name: string
  /** Smallest size first: the shelf tag shows the first one. */
  sizes: ProductSize[]
  /** Fat per 100 g or 100 ml. */
  fat: string
  /** Protein per 100 g or 100 ml. */
  protein: string
  description: string
  shelfLife: string
}

export type Milk = ProductDetails & { id: MilkVariant }
export type DairyProduct = ProductDetails & { id: DairyKind }
export type Product = Milk | DairyProduct

export const milks: Milk[] = [
  {
    id: 'full-cream',
    name: 'Full cream milk',
    sizes: [
      { label: '500 ml', price: 36 },
      { label: '1 litre', price: 70 },
    ],
    fat: '6%',
    protein: '3.3 g',
    description:
      'Milk as it comes from our Holstein and Jersey cows, only chilled and pasteurised. Boil it and you get a thick layer of malai.',
    shelfLife: '3 days in the fridge',
  },
  {
    id: 'toned',
    name: 'Toned milk',
    sizes: [
      { label: '500 ml', price: 30 },
      { label: '1 litre', price: 58 },
    ],
    fat: '3%',
    protein: '3.1 g',
    description:
      'Full cream milk with some of the cream taken off. Everyday milk for tea, coffee and the children’s glass.',
    shelfLife: '3 days in the fridge',
  },
  {
    id: 'a2',
    name: 'A2 Sahiwal milk',
    sizes: [
      { label: '500 ml', price: 48 },
      { label: '1 litre', price: 94 },
    ],
    fat: '4.5%',
    protein: '3.4 g',
    description:
      'Only from our 18 Sahiwal cows, milked and packed apart from the rest. Their milk has just the A2 kind of beta-casein protein.',
    shelfLife: '3 days in the fridge',
  },
  {
    id: 'skimmed',
    name: 'Skimmed milk',
    sizes: [
      { label: '500 ml', price: 28 },
      { label: '1 litre', price: 54 },
    ],
    fat: '0.5%',
    protein: '3.4 g',
    description:
      'Nearly all of the cream taken off, with the protein and calcium kept. Light enough to drink by the glass.',
    shelfLife: '3 days in the fridge',
  },
]

export const dairyProducts: DairyProduct[] = [
  {
    id: 'curd',
    name: 'Clay pot curd',
    sizes: [
      { label: '400 g', price: 45 },
      { label: '1 kg', price: 105 },
    ],
    fat: '4%',
    protein: '3.5 g',
    description:
      'Set overnight in clay pots from full cream milk. The clay draws off a little water, so it comes out thick, mild and only a little sour.',
    shelfLife: '5 days in the fridge',
  },
  {
    id: 'paneer',
    name: 'Fresh paneer',
    sizes: [
      { label: '200 g', price: 95 },
      { label: '500 g', price: 225 },
    ],
    fat: '22%',
    protein: '18 g',
    description:
      'Pressed every morning from full cream milk. Soft enough to crumble into bhurji, firm enough to grill as tikka.',
    shelfLife: '3 days in the fridge',
  },
  {
    id: 'ghee',
    name: 'Cultured ghee',
    sizes: [
      { label: '500 ml', price: 420 },
      { label: '1 litre', price: 820 },
    ],
    fat: '99.7%',
    protein: '0 g',
    description:
      'Slow-cooked in small batches from cultured butter, until it turns golden and smells nutty.',
    shelfLife: '9 months, no fridge needed',
  },
  {
    id: 'butter',
    name: 'Farm butter',
    sizes: [
      { label: '100 g', price: 60 },
      { label: '500 g', price: 280 },
    ],
    fat: '80%',
    protein: '0.6 g',
    description: 'Churned from fresh cream on Mondays and Thursdays, with a pinch of salt.',
    shelfLife: '4 weeks in the fridge',
  },
  {
    id: 'buttermilk',
    name: 'Masala chaas',
    sizes: [
      { label: '200 ml', price: 15 },
      { label: '1 litre', price: 55 },
    ],
    fat: '1%',
    protein: '1.5 g',
    description:
      'Buttermilk made from our curd, with roasted cumin, ginger and curry leaves. Best cold, after lunch.',
    shelfLife: '2 days in the fridge',
  },
  {
    id: 'cheese',
    name: 'Farmhouse cheese',
    sizes: [{ label: '200 g', price: 180 }],
    fat: '28%',
    protein: '24 g',
    description:
      'A mild, creamy cheese aged for six weeks in the dairy plant’s cold room. Good on toast and in sandwiches.',
    shelfLife: '6 weeks in the fridge',
  },
  {
    id: 'ice-cream',
    name: 'Vanilla ice cream',
    sizes: [{ label: '500 ml', price: 160 }],
    fat: '10%',
    protein: '3.6 g',
    description:
      'Made with our full cream milk, fresh cream, sugar and real vanilla. Nothing else.',
    shelfLife: '6 months in the freezer',
  },
]

export const allProducts: Product[] = [...milks, ...dairyProducts]

export function isMilk(product: Product): product is Milk {
  return milks.some((milk) => milk.id === product.id)
}

export function findProduct(id: string) {
  return allProducts.find((product) => product.id === id)
}

export function formatPrice(rupees: number) {
  return `₹${rupees.toLocaleString('en-IN')}`
}

/**
 * A product name to use mid-sentence: "Get full cream milk every morning".
 * Names that start with a code like A2 keep their capitals.
 */
export function nameInSentence(name: string) {
  return /^[A-Z][a-z]/.test(name) ? name[0].toLowerCase() + name.slice(1) : name
}
