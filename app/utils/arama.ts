import type { Urun } from '~/types/urun'

// Küçük harfe çevirir ve Türkçe karakterleri sadeleştirir: "Tişört" → "tisort"
export function normallestir(metin: string) {
  return metin
    .toLocaleLowerCase('tr')
    .replace(/ı/g, 'i')
    .replace(/ş/g, 's')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
}

// Yazılan her kelime, ürün adındaki ya da kategorisindeki bir kelimenin başıyla eşleşmeli
export function aramaEslesir(urun: Urun, aranan: string) {
  const kelimeler = normallestir(`${urun.ad} ${urun.kategori} ${urun.renk}`).split(/\s+/)
  const parcalar = normallestir(aranan).split(/\s+/).filter(Boolean)
  return parcalar.length > 0 && parcalar.every(p => kelimeler.some(k => k.startsWith(p)))
}