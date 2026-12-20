import type { Urun } from '~/types/urun'

// Ürün listesi uç noktasını sarar. Store kullanmaz; veriyi sayfalar çeker, organizmalara prop olarak geçer.
export function useUrunler() {
  return useFetch<Urun[]>('/api/urunler')
}
