import type { ApiUrun } from '~/types/katalog'

// Ürün listesini `katalog` store'u üzerinden (Express API) getirir. SSR'de sunucuda çekilir, yük istemciye taşınır.
// Çağıran `await useUrunler()` yazar; dönen nesnede data, pending (yükleniyor), error (hata) ve refresh (tekrar dene) vardır.
export async function useUrunler() {
  const katalog = useKatalogStore()
  const sonuc = useAsyncData<ApiUrun[]>('urunler', () => katalog.tumunuGetir())
  await sonuc

  // "Tekrar dene" API'ye gerçekten yeni istek atsın
  function refresh() {
    katalog.onbellekSil()
    return sonuc.refresh()
  }

  return { data: sonuc.data, pending: sonuc.pending, error: sonuc.error, refresh }
}
