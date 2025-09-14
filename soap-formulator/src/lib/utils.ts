export function formatCurrency(value: number, currency: 'RWF' | 'USD' = 'USD') {
  const locale = currency === 'RWF' ? 'rw-RW' : 'en-US'
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(value)
}

export function sumPercentages(items: { percentage: number }[]) {
  return items.reduce((acc, item) => acc + (Number(item.percentage) || 0), 0)
}

