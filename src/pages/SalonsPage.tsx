import { salons } from '../data/catalog.ts'
import { useStore } from '../context/StoreContext.tsx'

export function SalonsPage() {
  const { openAppointment } = useStore()

  return (
    <section className="mx-auto max-w-6xl px-5 py-14 pb-20 md:px-8 md:py-20">
      <p className="eyebrow">Maisons</p>
      <h1 className="serif mt-3 text-5xl md:text-6xl">Salons</h1>
      <p className="mt-5 max-w-2xl text-sm leading-8 text-[var(--stone)]">
        Five houses of the Maison, kept for private viewing. An appointment is
        arranged by the concierge; nothing is confirmed online.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {salons.map((salon) => (
          <article
            key={salon.city}
            className="border border-[var(--line)] bg-[var(--paper)] p-7"
          >
            <p className="eyebrow">{salon.hours}</p>
            <h2 className="serif mt-3 text-4xl">{salon.city}</h2>
            <p className="mt-3 text-sm">{salon.address}</p>
            <p className="mt-3 text-sm leading-7 text-[var(--stone)]">{salon.note}</p>
          </article>
        ))}
      </div>

      <div className="mt-12">
        <button className="btn btn-solid" onClick={openAppointment}>
          Book a Private Appointment
        </button>
      </div>
    </section>
  )
}
