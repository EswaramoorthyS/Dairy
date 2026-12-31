import { Link } from 'react-router'
import { formatPrice, isMilk, nameInSentence, type Product } from '@/data/products'
import { ProductArt } from './ProductArt'
import styles from './ProductCatalogue.module.css'

type ProductCatalogueProps = {
  products: Product[]
  /** The product named in the URL's #hash, shown with a brief highlight. */
  targetId?: string
}

/** Milk and chaas are labelled per 100 ml, everything else per 100 g. */
function isLiquid(product: Product) {
  return isMilk(product) || product.id === 'buttermilk'
}

/** Full details for each product: what it is, nutrition, how long it keeps, sizes and prices. */
export function ProductCatalogue({ products, targetId }: ProductCatalogueProps) {
  return (
    <div className={styles.catalogue}>
      {products.map((product) => (
        <article
          key={product.id}
          id={product.id}
          // Focus target for links to /products#<id>
          tabIndex={-1}
          className={styles.entry}
          data-targeted={product.id === targetId ? 'true' : undefined}
        >
          <div className={styles.art}>
            <ProductArt product={product} />
          </div>
          <div className={styles.body}>
            <h3 className={styles.name}>{product.name}</h3>
            <p className={styles.description}>{product.description}</p>
            <dl className={styles.facts}>
              <div>
                <dt>Fat</dt>
                <dd>{product.fat}</dd>
              </div>
              <div>
                <dt>Protein per {isLiquid(product) ? '100 ml' : '100 g'}</dt>
                <dd>{product.protein}</dd>
              </div>
              <div>
                <dt>Keeps</dt>
                <dd>{product.shelfLife}</dd>
              </div>
            </dl>
            <ul className={styles.sizes} aria-label={`${product.name} sizes and prices`}>
              {product.sizes.map((size) => (
                <li key={size.label}>
                  <span>{size.label}</span>
                  <strong>{formatPrice(size.price)}</strong>
                </li>
              ))}
            </ul>
            <Link className={styles.add} to={`/subscribe?add=${product.id}#plan`}>
              {isMilk(product)
                ? `Get ${nameInSentence(product.name)} every morning`
                : `Add ${nameInSentence(product.name)} to my deliveries`}
            </Link>
          </div>
        </article>
      ))}
    </div>
  )
}
