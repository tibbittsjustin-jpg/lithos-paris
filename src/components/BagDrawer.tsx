import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getProduct } from '../data/catalog.ts'
import { useStore } from '../context/StoreContext.tsx'
import { formatPrice } from '../lib/currency.ts'

export function BagDrawer() {
  const { bag, bagOpen, closeBag, removeFromBag, currency, lastAdded } = useStore()

  useEffect(() => {
    if (!bagOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeBag()
    }
    window.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [bagOpen, closeBag])

  if (!bagOpen) return null

  return (
    <>
      <button
        className="drawer-backdrop"
        aria-label="Close bag"
        onClick={closeBag}
      />
      <aside className="drawer" aria-label="Shopping bag">
        <div className="flex items-center justify-between border-b border-[var(--line)] px-6 py-5">
          <p className="eyebrow">Your Bag</p>
          <button className="nav-link" onClick={closeBag}>
            Close
          </button>
        </div>

        <div className="flex-1 overflow-auto px-6 py-6">
          {bag.length === 0 ? (
            <p className="serif text-3xl">Your bag is empty.</p>
          ) : (
            <div className="flex flex-col gap-6">
              {bag.map((line) => {
                const product = getProduct(line.slug)
                if (!product) return null
                return (
                  <div key={line.slug} className="flex gap-4">
                    <Link
                      to={`/pieces/${product.slug}`}
                      onClick={closeBag}
                      className="product-frame h-28 w-24 shrink-0"
                    >
                      <img src={product.image} alt={product.imageAlt} />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <p className="eyebrow">{product.collection}</p>
                      <Link
                        to={`/pieces/${product.slug}`}
                        onClick={closeBag}
                        className="serif mt-1 block text-2xl leading-none"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-2 text-sm text-[var(--stone)]">
                        {formatPrice(product.priceUsd, currency)}
                        {line.quantity > 1 ? ` · Qty ${line.quantity}` : ''}
                      </p>
                      <button
                        className="nav-link mt-3"
                        onClick={() => removeFromBag(product.slug)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        <div className="border-t border-[var(--line)] px-6 py-6">
          <p className="serif text-2xl leading-snug">
            Our concierge will contact you to complete your acquisition.
          </p>
          <p className="mt-3 text-sm leading-6 text-[var(--stone)]">
            {lastAdded
              ? `${lastAdded.name} has been reserved in your private bag.`
              : 'No payment is taken on this site.'}{' '}
            This Maison does not process orders online.
          </p>
          <button className="btn btn-solid mt-5 w-full" onClick={closeBag}>
            Continue Viewing
          </button>
        </div>
      </aside>
    </>
  )
}
