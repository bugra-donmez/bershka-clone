import type { Urun } from '~/types/urun'

// Tüm bedenlerin stoğu 0 ise ürün tükenmiştir. Karar ürün verisindeki
// tukenBedenler'den alınır (sepetteki ürün kopyasından değil).
export function tukendiMi(urun: Pick<Urun, 'bedenler' | 'tukenBedenler'>) {
  return urun.bedenler.length > 0 && urun.tukenBedenler.length === urun.bedenler.length
}
