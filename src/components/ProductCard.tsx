import { Link } from 'react-router-dom'
import type { Product } from '../data/catalog.ts'
import { useStore } from '../context/StoreContext.tsx'
import { formatPrice } from '../lib/currency.ts'

export function ProductCard({ product }: { product: Product }) {
  const { currency } = useStore()

  return (
    <article className="product-card">
      <Link to={`/pieces/${product.slug}`} className="block">
        <div className="product-frame">
          <img src={product.image} alt={product.imageAlt} />
        </div>
        <div className="pt-5">
          <p className="eyebrow">{product.collection}</p>
          <h3 className="serif mt-2 text-[1.7rem] leading-none">{product.name}</h3>
          <p className="mt-3 text-sm tracking-[0.08em] text-[var(--stone)]">
            {formatPrice(product.priceUsd, currency)}
          </p>
        </div>
      </Link>
    </article>
  )
}
