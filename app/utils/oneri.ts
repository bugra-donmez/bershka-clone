import type { Urun } from '~/types/urun'

// Kaynak ürüne benzer ürünleri seçer. Kaynak yoksa yeni ürünler öne gelir.
// Her modelden tek renk alınır, haricModeller listedekiler çıkarılır.
export function oneriSec(tum: Urun[], kaynak: Urun | null, haricModeller: string[], adet = 8) {
  const gorulen = new Set<string>(haricModeller)

  const uygun = tum.filter(
    x => !kaynak || x.cinsiyet === kaynak.cinsiyet || x.cinsiyet === 'unisex' || kaynak.cinsiyet === 'unisex'
  )

  const sirali = kaynak
    ? [...uygun].sort((a, b) => Number(b.kategori === kaynak.kategori) - Number(a.kategori === kaynak.kategori))
    : [...uygun].sort((a, b) => Number(!!b.yeni) - Number(!!a.yeni))

  return sirali
    .filter((x) => {
      if (gorulen.has(x.model)) return false
      gorulen.add(x.model)
      return true
    })
    .slice(0, adet)
}