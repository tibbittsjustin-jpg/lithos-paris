import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard.tsx'
import { collections, products } from '../data/catalog.ts'
import { useStore } from '../context/StoreContext.tsx'

export function HomePage() {
  const { openAppointment } = useStore()
  const [parallax, setParallax] = useState(0)
  const featured = products.filter((product) => product.featured)

  useEffect(() => {
    const onScroll = () => {
      setParallax(Math.min(window.scrollY * 0.18, 80))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <section className="hero">
        <div
          className="hero-media"
          style={{
            backgroundImage: "url('/images/hero/hero-principal.jpg')",
            ['--parallax' as string]: `${parallax}px`,
          }}
        />
        <div className="hero-shade" />
        <div className="hero-copy relative z-10 mx-auto flex max-w-5xl flex-col items-center justify-end px-5 pb-10 pt-16 text-center md:justify-center md:pb-0 md:pt-24">
          <p className="eyebrow hero-kicker fade-up">Haute Pétrologie</p>
          <h1 className="serif fade-up mt-5 max-w-4xl text-5xl leading-[0.95] md:text-7xl">
            Formed over 4 billion years. Perfected for you.
          </h1>
          <p className="fade-up mt-6 max-w-xl text-sm leading-7 text-[rgba(246,241,232,0.78)] md:text-base">
            Lithos Paris presents singular stones as objects of ceremony: river
            galets, volcanic glass, desert roses, and alpine granite, each
            accompanied by a certificate of authenticity.
          </p>
          <div className="fade-up mt-9 flex w-full max-w-xl flex-col gap-3 sm:flex-row sm:justify-center">
            <Link to="/collections" className="btn btn-gold">
              Discover the Collections
            </Link>
            <button className="btn btn-ghost text-[var(--ivory)]" onClick={openAppointment}>
              Book a Private Appointment
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20 text-center md:py-28">
        <p className="eyebrow">The Maison</p>
        <h2 className="serif mt-4 text-4xl leading-tight md:text-5xl">
          A house devoted to the dignity of stone.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[var(--stone)] md:text-base">
          Founded in Paris as an atelier of haute pétrologie, Lithos treats each
          specimen as a finished work: measured, registered, and offered only
          after selection by the Master Geologist.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Collections</p>
            <h2 className="serif mt-3 text-4xl md:text-5xl">Six studies in stone</h2>
          </div>
          <Link to="/collections" className="nav-link hidden md:inline">
            View all
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((collection) => (
            <Link
              key={collection.slug}
              to={`/collections/${collection.slug}`}
              className="group block"
            >
              <div className="product-frame">
                <img src={collection.image} alt={collection.name} />
              </div>
              <p className="eyebrow mt-5">{collection.kicker}</p>
              <h3 className="serif mt-2 text-3xl">{collection.name}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--stone)]">
                {collection.summary}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-5 md:px-8">
        <p className="eyebrow">Selected Pieces</p>
        <h2 className="serif mt-3 text-4xl md:text-5xl">From the current register</h2>
        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="mt-24 grid md:grid-cols-2">
        <div
          className="min-h-[420px] bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hero/hero-mineral.jpg')" }}
        />
        <div className="flex items-center bg-[var(--ink)] px-6 py-16 text-[var(--ivory)] md:px-14">
          <div>
            <p className="eyebrow text-[var(--gold)]">Heritage</p>
            <h2 className="serif mt-4 text-4xl leading-tight md:text-5xl">
              Older than the cities that keep them.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-8 text-[rgba(246,241,232,0.72)]">
              Every Lithos piece is entered in the Maison register with origin,
              approximate age, mass, and finish. The certificate is part of the
              object.
            </p>
            <Link to="/heritage" className="btn btn-ghost mt-8 text-[var(--ivory)]">
              Read Our Story
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
