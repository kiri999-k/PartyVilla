export function formatCurrency(amount: number, locale = "en-US", currency = "USD") {
  try {
    return new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 2 }).format(amount)
  } catch {
    // Fallback
    return `$${amount.toFixed(2)}`
  }
}
