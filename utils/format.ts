export function formatTRY(amount: number): string {
  return new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount)
}

export function splitPrice(amount: number): { whole: string; fraction: string } {
  const formatted = formatTRY(amount)
  const parts = formatted.split(',')
  return {
    whole: parts[0] || '0',
    fraction: parts[1] || '00'
  }
}

export function formatDateTR(isoDate: string): string {
  const date = new Date(isoDate)
  return date.toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}

export function getDeliveryDateLabel(daysToAdd: number): string {
  if (daysToAdd <= 0) return 'Bugün'
  if (daysToAdd === 1) return 'Yarın'
  const date = new Date()
  date.setDate(date.getDate() + daysToAdd)
  return date.toLocaleDateString('tr-TR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  })
}

export function generateOrderNumber(): string {
  const p1 = Math.floor(400 + Math.random() * 99)
  const p2 = Math.floor(1000000 + Math.random() * 8999999)
  const p3 = Math.floor(1000000 + Math.random() * 8999999)
  return `${p1}-${p2}-${p3}`
}

export function slugifyTR(text: string): string {
  return text
    .toLowerCase()
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
