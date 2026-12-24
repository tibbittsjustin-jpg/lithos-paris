import { Link } from 'react-router-dom'

const eras = [
  {
    era: 'Hadean',
    title: 'The first crust',
    text: 'The Maison’s mythology begins where the planet cooled: stone as the oldest archive.',
  },
  {
    era: 'Archean',
    title: 'A language of grain',
    text: 'Long before cities, rivers and fire were already finishing the objects we now present.',
  },
  {
    era: 'Paris',
    title: 'The founding atelier',
    text: 'Lithos Paris was established as a house of haute pétrologie, devoted to selection rather than ornament.',
  },
  {
    era: 'Today',
    title: 'Five salons',
    text: 'Paris, Milan, New York, Tokyo, and Salt Lake City receive private clients by appointment.',
  },
]

export function HeritagePage() {
  return (
    <>
      <section
        className="relative min-h-[62svh] bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero/texture-strate.jpg')" }}
      >
        <div className="absolute inset-0 bg-[rgba(12,11,10,0.48)]" />
        <div className="relative z-10 mx-auto flex min-h-[62svh] max-w-4xl flex-col justify-end px-5 py-16 text-[var(--ivory)]">
          <p className="eyebrow hero-kicker">Heritage</p>
          <h1 className="serif mt-4 text-5xl md:text-7xl">Our Story</h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-16 md:py-24">
        <p className="serif text-3xl leading-snug md:text-4xl">
          Lithos Paris exists to give stone the same ceremony reserved for
          watches, leather, and scent.
        </p>
        <p className="mt-8 text-sm leading-8 text-[var(--stone)] md:text-base">
          The Maison does not improve upon geology. It selects. Each specimen is
          weighed, photographed, and entered in the register with origin,
          approximate age, and finish. The Anthropology Collection studies
          ordinary fieldstones and cobbles as cultural objects; Riverbed Classics honour water;
          Volcanic Noir honours fire; Desert Heritage honours heat; Alpine
          Granite honours mass; Haute Pierre is reserved for the rarest editions.
        </p>
        <p className="mt-6 text-sm leading-8 text-[var(--stone)] md:text-base">
          Every acquisition is accompanied by a certificate of authenticity and
          the note of hand-selection by our Master Geologist. Private clients
          are received in salon. The piece is never hurried.
        </p>
      </section>

      <img
        src="/images/editorial/linen-galet.jpg"
        alt="A river stone resting on linen"
        className="h-[62svh] w-full object-cover object-[center_78%]"
      />

      <section className="mx-auto max-w-5xl px-5 pb-10">
        <div className="grid gap-8 md:grid-cols-2">
          {eras.map((item) => (
            <article key={item.era} className="border-t border-[var(--line)] pt-6">
              <p className="eyebrow">{item.era}</p>
              <h2 className="serif mt-3 text-3xl">{item.title}</h2>
              <p className="mt-3 text-sm leading-7 text-[var(--stone)]">{item.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-14 text-center">
          <Link to="/salons" className="btn btn-solid">
            Visit a Salon
          </Link>
        </div>
      </section>
    </>
  )
}
