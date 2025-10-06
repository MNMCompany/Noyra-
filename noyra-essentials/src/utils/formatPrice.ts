export function formatPrice(value: number, currency: string = "EUR", locale: string = "en-NL") {
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(value);
}
