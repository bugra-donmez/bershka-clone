import type { Urun } from '~/types/urun'

// Ürün listesi uç noktasını sarar. Store kullanmaz; veriyi sayfalar çeker, organizmalara prop olarak geçer.
// Dönen nesnede data, pending (yükleniyor), error (hata) ve refresh (tekrar dene) vardır.
export function useUrunler() {
  return useFetch<Urun[]>('/api/urunler')
}
