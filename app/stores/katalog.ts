import { defineStore } from 'pinia'
import type { ApiHata, SayfaliYanit } from '~/types/api'
import type { ApiUrun } from '~/types/katalog'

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
    hata: ''
  }),

  getters: {
    idyeGoreBul: state => (id: number): ApiUrun | undefined => state.urunler.find(u => u.id === id)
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

    // Bir sonraki `tumunuGetir()` çağrısının API'ye gitmesi için önbelleği düşürür
    onbellekSil() {
      this.yuklendi = false
    }
  }
})
