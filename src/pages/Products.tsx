import { DairyPack, MilkPacket } from '@/components/scene'
import { Chiller, type ChillerShelf } from '@/components/sections/chiller/Chiller'
import { SubscribeBand } from '@/components/sections/home/SubscribeBand'
import { ProductArt } from '@/components/sections/products/ProductArt'
import { ProductCatalogue } from '@/components/sections/products/ProductCatalogue'
import { PageIntro } from '@/components/ui/PageIntro'
import { Section } from '@/components/ui/Section'
import { dairyProducts, formatPrice, milks, type Product } from '@/data/products'
import { useScrollToHash } from '@/hooks/useScrollToHash'
import styles from './Products.module.css'

function shelf(id: string, label: string, products: Product[]): ChillerShelf {
  return {
    id,
    label,
    items: products.map((product) => ({
      id: product.id,
      name: product.name,
      meta: `${product.sizes[0].label}, ${product.fat} fat`,
      price: formatPrice(product.sizes[0].price),
      to: `/products#${product.id}`,
      art: <ProductArt product={product} />,
    })),
  }
}

const shelves = [
  shelf('milk', 'Milk', milks),
  shelf('fresh', 'Curd, paneer, ghee and butter', dairyProducts.slice(0, 4)),
  shelf('treats', 'Chaas, cheese and ice cream', dairyProducts.slice(4)),
]

export function Products() {
  const targetId = useScrollToHash()

  return (
    <>
      <title>Products | Hundred Bells Dairy</title>
      <PageIntro
        title="Milk and dairy from our own herd"
        lead="Four kinds of milk, plus curd, paneer, ghee, butter, buttermilk, cheese and ice cream, made on the farm from the same day’s milk."
        art={
          <div className={styles.introArt}>
            <DairyPack className={styles.introItem} kind="curd" />
            <MilkPacket className={styles.introItem} variant="a2" float />
            <MilkPacket className={styles.introItem} variant="full-cream" float delay={-1.2} />
            <DairyPack className={styles.introItem} kind="ghee" />
          </div>
        }
      />

      <Section
        title="In the chiller today"
        lead="Choose a product to see what’s in it, how long it keeps and the sizes it comes in."
      >
        <Chiller shelves={shelves} />
      </Section>

      <Section
        id="milk"
        tone="white"
        title="Milk"
        lead="Four milks from one herd. Every pouch is pasteurised, chilled to 4 °C and on your doorstep the morning it was milked."
      >
        <ProductCatalogue products={milks} targetId={targetId} />
      </Section>

      <Section
        id="dairy"
        title="Made from our milk"
        lead="The afternoon milking goes into curd, paneer, ghee, butter, chaas, cheese and ice cream, all made in our own dairy plant."
      >
        <ProductCatalogue products={dairyProducts} targetId={targetId} />
      </Section>

      <SubscribeBand />
    </>
  )
}
