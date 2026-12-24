import { Link, useParams } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard.tsx'
import {
  collections,
  getCollection,
  products,
  productsInCollection,
} from '../data/catalog.ts'

export function CollectionsPage() {
  const { slug } = useParams()
  const collection = slug ? getCollection(slug) : undefined
  const list = slug ? productsInCollection(slug) : products

  if (slug && !collection) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-24 text-center">
        <h1 className="serif text-5xl">Collection not found</h1>
        <Link to="/collections" className="btn btn-solid mt-8">
          Return to Collections
        </Link>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-14 pb-20 md:px-8 md:py-20">
      <p className="eyebrow">{collection ? collection.kicker : 'The Register'}</p>
      <h1 className="serif mt-3 text-5xl md:text-6xl">
        {collection ? collection.name : 'Collections'}
      </h1>
      <p className="mt-5 max-w-2xl text-sm leading-8 text-[var(--stone)]">
        {collection
          ? collection.summary
          : `${products.length} specimens currently entered in the Maison register. Each piece is unique, hand-selected, and accompanied by a certificate of authenticity.`}
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          to="/collections"
          className={`nav-link border px-3 py-2 ${
            !slug ? 'border-[var(--ink)]' : 'border-[var(--line)]'
          }`}
        >
          All
        </Link>
        {collections.map((item) => (
          <Link
            key={item.slug}
            to={`/collections/${item.slug}`}
            className={`nav-link border px-3 py-2 ${
              slug === item.slug ? 'border-[var(--ink)]' : 'border-[var(--line)]'
            }`}
          >
            {item.name}
          </Link>
        ))}
      </div>

      <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </section>
  )
}
