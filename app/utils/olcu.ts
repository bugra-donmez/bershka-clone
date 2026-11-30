export function olcuYaz(cm: number | null, birim: 'cm' | 'in') {
  if (cm === null) return '-'
  return birim === 'cm' ? `${cm} cm` : `${(cm / 2.54).toFixed(1)} in`
}