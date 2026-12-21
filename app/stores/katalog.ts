import { defineStore } from 'pinia'
import { collection, getDocs } from 'firebase/firestore'
import type { ApiHata, SayfaliYanit } from '~/types/api'
import type { ApiUrun, StokHaritasi, StokKaydi } from '~/types/katalog'

// API hata gövdesini ({ hata: { kod, mesaj } }) anlamlı Türkçe mesaja çevirir.
function apiHatasiMesaji(e: unknown, varsayilan: string): string {
  if (typeof e === 'object' && e !== null) {
    const durum = 'statusCode' in e && typeof e.statusCode === 'number' ? e.statusCode : undefined
    const govde = 'data' in e ? (e.data as Partial<ApiHata> | undefined) : undefined
    const mesaj = govde?.hata?.mesaj
    if (typeof mesaj === 'string' && mesaj) return mesaj
    if (durum === undefined) return 'Katalog sunucusuna ulaşılamadı. API çalışıyor mu? (npm run dev:tum)'
    if (durum === 404) return 'Ürün bulunamadı.'
    if (durum >= 500) return 'Katalog sunucusunda bir hata oluştu, tekrar dene.'
  }
  return varsayilan
}

// Express katalog API'sinden gelen ürünler. Kalıcı değildir; SSR yükü ile istemciye taşınır.
export const useKatalogStore = defineStore('katalog', {
  state: () => ({
    urunler: [] as ApiUrun[],
    yuklendi: false,
    yukleniyor: false,
    hata: '',
    // Firestore `stoklar/{urunId}` dokümanlarından gelen güncel stok (urun id → beden → adet).
    // Yalnızca tarayıcıda, bileşen mount olduktan sonra dolar; kalıcı değildir.
    stoklar: {} as Record<number, StokHaritasi>,
    stoklarYuklendi: false,
    stoklarYukleniyor: false
  }),

  getters: {
    idyeGoreBul: state => (id: number): ApiUrun | undefined => state.urunler.find(u => u.id === id),

    // Ürünün `stok` ve `tukenBedenler` alanlarını güncel stokla değiştirilmiş kopyasını verir.
    // `stoklar/{id}` dokümanı yoksa (ya da henüz okunmadıysa) ürün olduğu gibi, başlangıç stoğuyla döner.
    guncelStok: state => (urun: ApiUrun): ApiUrun => {
      const stok = state.stoklar[urun.id]
      if (!stok) return urun
      return { ...urun, stok, tukenBedenler: urun.bedenler.filter(b => (stok[b] ?? 0) <= 0) }
    },

    // Tüm katalog, güncel stokla
    guncelUrunler(): ApiUrun[] {
      return this.urunler.map(u => this.guncelStok(u))
    }
  },

  actions: {
    // Tüm ürünleri getirir (sayfalı yanıtı açar). Daha önce yüklendiyse tekrar istemez; `zorla` ile yeniler.
    async tumunuGetir(zorla = false): Promise<ApiUrun[]> {
      if (this.yuklendi && !zorla) return this.urunler
      this.yukleniyor = true
      this.hata = ''
      try {
        const yanit = await $fetch<SayfaliYanit<ApiUrun>>('/api/urunler', {
          baseURL: useRuntimeConfig().public.apiBase,
          query: { sayfaBoyutu: 100 }
        })
        this.urunler = yanit.veri
        this.yuklendi = true
        return this.urunler
      } catch (e: unknown) {
        this.hata = apiHatasiMesaji(e, 'Ürünler yüklenemedi.')
        throw new Error(this.hata)
      } finally {
        this.yukleniyor = false
      }
    },

    // Tek ürünü getirir ve listeye ekler/günceller. Ürün yoksa `statusCode: 404` taşıyan hata fırlatır.
    async birGetir(id: number | string): Promise<ApiUrun> {
      try {
        const urun = await $fetch<ApiUrun>(`/api/urunler/${id}`, {
          baseURL: useRuntimeConfig().public.apiBase
        })
        const sira = this.urunler.findIndex(u => u.id === urun.id)
        if (sira >= 0) this.urunler[sira] = urun
        else this.urunler.push(urun)
        return urun
      } catch (e: unknown) {
        const durum = typeof e === 'object' && e !== null && 'statusCode' in e && typeof e.statusCode === 'number'
          ? e.statusCode
          : undefined
        throw createError({ statusCode: durum ?? 503, statusMessage: apiHatasiMesaji(e, 'Ürün yüklenemedi.') })
      }
    },

    // Firestore `stoklar` koleksiyonunu okur. YALNIZCA tarayıcıda çağrılır (onMounted); SSR çıktısı başlangıç stoğuyla kalır.
    // Okunamazsa (ör. kurallar yayınlanmamış) sessizce başlangıç stoğuyla devam edilir.
    async stoklariGetir(zorla = false): Promise<void> {
      if (!import.meta.client) return
      if (this.stoklarYukleniyor || (this.stoklarYuklendi && !zorla)) return
      this.stoklarYukleniyor = true
      try {
        const { $db } = useNuxtApp()
        const sonuc = await getDocs(collection($db, 'stoklar'))
        const yeni: Record<number, StokHaritasi> = {}
        for (const d of sonuc.docs) {
          const veri = d.data() as Partial<StokKaydi>
          if (veri.stok) yeni[Number(d.id)] = veri.stok
        }
        this.stoklar = yeni
        this.stoklarYuklendi = true
      } catch (e: unknown) {
        console.warn('Stoklar okunamadı, başlangıç stoğu gösteriliyor.', e)
      } finally {
        this.stoklarYukleniyor = false
      }
    },

    // Sipariş ya da iade sonrası bir ürünün stoğunu yerelde günceller
    stokGuncelle(urunId: number, stok: StokHaritasi) {
      this.stoklar = { ...this.stoklar, [urunId]: stok }
    },

    // Bir sonraki `tumunuGetir()` çağrısının API'ye gitmesi için önbelleği düşürür
    onbellekSil() {
      this.yuklendi = false
    }
  }
})
