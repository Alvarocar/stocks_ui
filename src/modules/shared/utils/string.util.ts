
const currencyUSDFormatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    signDisplay: 'auto',
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  })

export const formatToCurrency = (value: number): string => {
  return currencyUSDFormatter.format(value);
}