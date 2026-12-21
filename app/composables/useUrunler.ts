import type { ApiUrun } from '~/types/katalog'

// Ürün listesini `katalog` store'u üzerinden (Express API) getirir. SSR'de sunucuda çekilir, yük istemciye taşınır.
// Çağıran `await useUrunler()` yazar; dönen nesnede data, pending (yükleniyor), error (hata) ve refresh (tekrar dene) vardır.
export async function useUrunler() {
  const katalog = useKatalogStore()

  // Güncel stok (Firestore `stoklar`) yalnızca tarayıcıda, mount sonrası okunur; SSR başlangıç stoğuyla çizilir.
  // Bileşen bağlamı kaybolmasın diye await'ten önce kaydedilir.
  onMounted(() => { katalog.stoklariGetir() })

  const sonuc = useAsyncData<ApiUrun[]>('urunler', () => katalog.tumunuGetir())
  await sonuc

  // Ürünler güncel stokla birleştirilmiş hâlde döner (stok dokümanı yoksa başlangıç stoğu)
  const data = computed(() => sonuc.data.value?.map(u => katalog.guncelStok(u)))

  // "Tekrar dene" API'ye gerçekten yeni istek atsın
  function refresh() {
    katalog.onbellekSil()
    return sonuc.refresh()
  }

  return { data, pending: sonuc.pending, error: sonuc.error, refresh }
}
