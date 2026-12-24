import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { getProduct, type Product } from '../data/catalog.ts'
import type { CurrencyCode } from '../lib/currency.ts'

type BagLine = {
  slug: string
  quantity: number
}

type StoreValue = {
  currency: CurrencyCode
  setCurrency: (currency: CurrencyCode) => void
  bag: BagLine[]
  bagCount: number
  bagOpen: boolean
  appointmentOpen: boolean
  lastAdded: Product | null
  addToBag: (slug: string) => void
  removeFromBag: (slug: string) => void
  openBag: () => void
  closeBag: () => void
  openAppointment: () => void
  closeAppointment: () => void
}

const StoreContext = createContext<StoreValue | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    const stored = window.localStorage.getItem('lithos-currency')
    return stored === 'EUR' || stored === 'GBP' || stored === 'JPY' || stored === 'USD'
      ? stored
      : 'USD'
  })

  const setCurrency = (next: CurrencyCode) => {
    window.localStorage.setItem('lithos-currency', next)
    setCurrencyState(next)
  }
  const [bag, setBag] = useState<BagLine[]>([])
  const [bagOpen, setBagOpen] = useState(false)
  const [appointmentOpen, setAppointmentOpen] = useState(false)
  const [lastAdded, setLastAdded] = useState<Product | null>(null)

  const value = useMemo<StoreValue>(() => {
    const bagCount = bag.reduce((sum, line) => sum + line.quantity, 0)

    return {
      currency,
      setCurrency,
      bag,
      bagCount,
      bagOpen,
      appointmentOpen,
      lastAdded,
      addToBag: (slug: string) => {
        const product = getProduct(slug)
        if (!product) return
        setBag((current) => {
          const existing = current.find((line) => line.slug === slug)
          if (existing) {
            return current.map((line) =>
              line.slug === slug
                ? { ...line, quantity: line.quantity + 1 }
                : line,
            )
          }
          return [...current, { slug, quantity: 1 }]
        })
        setLastAdded(product)
        setBagOpen(true)
      },
      removeFromBag: (slug: string) => {
        setBag((current) => current.filter((line) => line.slug !== slug))
      },
      openBag: () => setBagOpen(true),
      closeBag: () => setBagOpen(false),
      openAppointment: () => setAppointmentOpen(true),
      closeAppointment: () => setAppointmentOpen(false),
    }
  }, [appointmentOpen, bag, bagOpen, currency, lastAdded])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const value = useContext(StoreContext)
  if (!value) {
    throw new Error('useStore must be used within StoreProvider')
  }
  return value
}
