// Currency symbols mapping
const CURRENCY_SYMBOLS = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  JPY: '¥',
  AUD: 'A$',
  CAD: 'C$',
  CHF: 'CHF',
  CNY: '¥',
  INR: '₹',
  SGD: 'S$',
  HKD: 'HK$',
  NZD: 'NZ$',
  MXN: 'MX$',
  BRL: 'R$',
  ZAR: 'R',
  KRW: '₩',
  AED: 'د.إ',
  SAR: '﷼',
  THB: '฿',
  MYR: 'RM',
}

/**
 * Format a price with currency symbol
 * @param {number} price - The price to format
 * @param {string} currencyCode - ISO 4217 currency code (e.g., 'USD', 'EUR')
 * @returns {string} Formatted price string
 */
export function formatPrice(price, currencyCode = 'USD') {
  if (price === null || price === undefined) {
    return 'Price not available'
  }

  const symbol = CURRENCY_SYMBOLS[currencyCode] || currencyCode
  const numericPrice = parseFloat(price)

  if (isNaN(numericPrice)) {
    return 'Price not available'
  }

  // For currencies like JPY, KRW that typically don't use decimals
  const decimals = ['JPY', 'KRW'].includes(currencyCode) ? 0 : 2

  // Format the number
  const formattedNumber = numericPrice.toFixed(decimals)

  // Return formatted string based on currency position preference
  // Most currencies use symbol before, some use after
  if (['EUR', 'GBP'].includes(currencyCode)) {
    return `${formattedNumber} ${symbol}`
  } else {
    return `${symbol}${formattedNumber}`
  }
}

/**
 * Get currency symbol for a currency code
 * @param {string} currencyCode - ISO 4217 currency code
 * @returns {string} Currency symbol
 */
export function getCurrencySymbol(currencyCode = 'USD') {
  return CURRENCY_SYMBOLS[currencyCode] || currencyCode
}

