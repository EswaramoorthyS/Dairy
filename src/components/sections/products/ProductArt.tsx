import { DairyPack, MilkPacket } from '@/components/scene'
import { isMilk, type Product } from '@/data/products'

/** The drawing for any product: a milk pouch, or the right pot, jar, block or tub. */
export function ProductArt({ product, className }: { product: Product; className?: string }) {
  return isMilk(product) ? (
    <MilkPacket className={className} variant={product.id} volume={product.sizes[0].label} />
  ) : (
    <DairyPack className={className} kind={product.id} />
  )
}
