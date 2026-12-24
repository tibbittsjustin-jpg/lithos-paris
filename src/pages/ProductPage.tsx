import { Link, useParams } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard.tsx'
import { getProduct, products } from '../data/catalog.ts'
import { useStore } from '../context/StoreContext.tsx'
import { formatPrice } from '../lib/currency.ts'

export function ProductPage() {
  const { slug } = useParams()
  const product = slug ? getProduct(slug) : undefined
  const { addToBag, openAppointment, currency } = useStore()

  if (!product) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-24 text-center">
        <h1 className="serif text-5xl">Piece not found</h1>
        <Link to="/collections" className="btn btn-solid mt-8">
          Return to Collections
        </Link>
      </section>
    )
  }

  const related = products
    .filter(
      (item) =>
        item.collectionSlug === product.collectionSlug && item.slug !== product.slug,
    )
    .slice(0, 3)

  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-10 pb-16 md:grid-cols-2 md:px-8 md:py-16">
        <div className="product-frame md:sticky md:top-28">
          <img src={product.image} alt={product.imageAlt} />
        </div>
        <div className="md:py-6">
          <p className="eyebrow">{product.collection}</p>
          <h1 className="serif mt-3 text-5xl leading-none md:text-6xl">
            {product.name}
          </h1>
          <p className="mt-5 text-lg tracking-[0.08em]">
            {formatPrice(product.priceUsd, currency)}
          </p>
          <p className="mt-6 text-sm leading-8 text-[var(--stone)]">
            {product.description}
          </p>

          <dl className="mt-8 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {[
              ['Origin', product.origin],
              ['Approximate age', product.age],
              ['Weight', product.weight],
              ['Finish', product.finish],
            ].map(([label, value]) => (
              <div key={label} className="grid grid-cols-2 gap-4 py-4 text-sm">
                <dt className="eyebrow">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-6 text-sm leading-7 text-[var(--stone)]">
            {product.certificate} Hand-selected by our Master Geologist.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              className="btn btn-solid flex-1"
              onClick={() => addToBag(product.slug)}
            >
              Add to Bag
            </button>
            <button className="btn btn-ghost flex-1" onClick={openAppointment}>
              Book a Private Appointment
            </button>
          </div>
          <p className="mt-4 text-xs leading-6 tracking-[0.08em] text-[var(--stone)] uppercase">
            Complimentary salon viewing · Certificate included · Concierge acquisition
          </p>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="mx-auto max-w-7xl px-5 py-10 pb-20 md:px-8">
          <p className="eyebrow">From the same collection</p>
          <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      ) : null}
    </>
  )
}
