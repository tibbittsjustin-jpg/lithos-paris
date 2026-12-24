import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useStore } from '../context/StoreContext.tsx'
import { currencies, type CurrencyCode } from '../lib/currency.ts'

const links = [
  { to: '/collections', label: 'Collections' },
  { to: '/heritage', label: 'Heritage' },
  { to: '/salons', label: 'Salons' },
]

export function Header() {
  const { bagCount, openBag, openAppointment, currency, setCurrency } = useStore()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <div className="announce">
        Private viewings by appointment · Paris · Milan · New York · Tokyo · Salt Lake City
      </div>
      <header className="site-header">
        <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-8">
          <button
            className="nav-link md:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            Menu
          </button>

          <nav className="hidden items-center gap-7 md:flex">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <Link to="/" className="wordmark absolute left-1/2 -translate-x-1/2">
            Lithos Paris
          </Link>

          <div className="flex items-center gap-4 md:gap-6">
            <label className="hidden items-center gap-2 md:flex">
              <span className="sr-only">Currency</span>
              <select
                className="nav-link bg-transparent"
                value={currency}
                onChange={(event) =>
                  setCurrency(event.target.value as CurrencyCode)
                }
              >
                {(Object.keys(currencies) as CurrencyCode[]).map((code) => (
                  <option key={code} value={code}>
                    {code}
                  </option>
                ))}
              </select>
            </label>
            <button className="nav-link hidden md:inline" onClick={openAppointment}>
              Appointment
            </button>
            <button className="nav-link" onClick={openBag}>
              Bag ({bagCount})
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div className="mobile-nav">
          <button
            className="nav-link absolute right-5 top-6"
            onClick={() => setMenuOpen(false)}
          >
            Close
          </button>
          <div className="flex flex-col gap-6">
            <Link to="/" className="serif text-4xl" onClick={() => setMenuOpen(false)}>
              Maison
            </Link>
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="serif text-4xl"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <button
              className="btn btn-solid mt-4 w-full"
              onClick={() => {
                setMenuOpen(false)
                openAppointment()
              }}
            >
              Book a Private Appointment
            </button>
            <label className="mt-4 flex items-center justify-between border-t border-[var(--line)] pt-5">
              <span className="eyebrow">Currency</span>
              <select
                className="nav-link bg-transparent"
                value={currency}
                onChange={(event) =>
                  setCurrency(event.target.value as CurrencyCode)
                }
              >
                {(Object.keys(currencies) as CurrencyCode[]).map((code) => (
                  <option key={code} value={code}>
                    {code}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      ) : null}
    </>
  )
}
