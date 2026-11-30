export function fiyatYaz(tutar: number) {
  return (
    tutar.toLocaleString('tr-TR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }) + ' TL'
  )
}