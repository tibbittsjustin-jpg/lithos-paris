import { useEffect, useState } from 'react'
import { salons } from '../data/catalog.ts'
import { useStore } from '../context/StoreContext.tsx'

export function AppointmentModal() {
  const { appointmentOpen, closeAppointment } = useStore()
  const [salon, setSalon] = useState(salons[0]?.city ?? 'Paris')
  const [requested, setRequested] = useState(false)

  useEffect(() => {
    if (!appointmentOpen) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setRequested(false)
        closeAppointment()
      }
    }
    window.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [appointmentOpen, closeAppointment])

  if (!appointmentOpen) return null

  const dismiss = () => {
    setRequested(false)
    closeAppointment()
  }

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="appointment-title">
      <button className="modal-backdrop" aria-label="Close appointment" onClick={dismiss} />
      <div className="modal-panel">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">Private Client</p>
            <h2 id="appointment-title" className="serif mt-2 text-4xl leading-none">
              Book a Private Appointment
            </h2>
          </div>
          <button className="nav-link" onClick={dismiss}>
            Close
          </button>
        </div>

        {requested ? (
          <div className="mt-8">
            <p className="serif text-3xl leading-snug">
              Your request has been received by the {salon} salon.
            </p>
            <p className="mt-4 text-sm leading-7 text-[var(--stone)]">
              Our concierge will contact you to arrange a private viewing. No
              personal details are collected on this site.
            </p>
            <button className="btn btn-solid mt-8 w-full" onClick={dismiss}>
              Return to the Maison
            </button>
          </div>
        ) : (
          <div className="mt-8">
            <p className="text-sm leading-7 text-[var(--stone)]">
              Choose a salon. A viewing is arranged without payment and without
              an online form.
            </p>
            <div className="mt-6 grid gap-3">
              {salons.map((item) => (
                <button
                  key={item.city}
                  type="button"
                  className={`border px-4 py-4 text-left transition ${
                    salon === item.city
                      ? 'border-[var(--ink)] bg-[var(--cream)]'
                      : 'border-[var(--line)]'
                  }`}
                  onClick={() => setSalon(item.city)}
                >
                  <span className="serif block text-2xl">{item.city}</span>
                  <span className="mt-1 block text-sm text-[var(--stone)]">
                    {item.address}
                  </span>
                </button>
              ))}
            </div>
            <button
              className="btn btn-solid sticky bottom-0 mt-6 w-full shadow-[0_-16px_24px_var(--ivory)]"
              onClick={() => setRequested(true)}
            >
              Request a Private Viewing
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
