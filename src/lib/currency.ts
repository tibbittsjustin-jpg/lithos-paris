export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'JPY'

export const currencies: Record<
  CurrencyCode,
  { label: string; rate: number; locale: string }
> = {
  USD: { label: 'USD', rate: 1, locale: 'en-US' },
  EUR: { label: 'EUR', rate: 0.92, locale: 'fr-FR' },
  GBP: { label: 'GBP', rate: 0.79, locale: 'en-GB' },
  JPY: { label: 'JPY', rate: 157, locale: 'ja-JP' },
}

export function formatPrice(priceUsd: number | null, currency: CurrencyCode) {
  if (priceUsd === null) return 'Price upon request'
  const { rate, locale } = currencies[currency]
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(Math.round(priceUsd * rate))
}
