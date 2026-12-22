import { defineStore } from 'pinia'
import type { Urun } from '~/types/urun'
import type { SepetKalemi } from '~/types/sepet'

export type HesapGorunumu = 'giris' | 'kayit' | 'unuttum'
export type MenuAnahtari = 'kadin' | 'erkek' | 'influencers'

export interface SilinenOge {
  tur: 'sepet' | 'favori'
  gorsel: string
  kalem?: SepetKalemi
  urunId?: number
}

export const useArayuzStore = defineStore('arayuz', {
  state: () => ({
    hesapPaneli: false,
    gorunum: 'giris' as HesapGorunumu,
    aramaPaneli: false,
    menuPaneli: null as MenuAnahtari | null,
    sepetPaneli: false,
    eklenen: null as { urun: Urun; beden: string } | null,
    silindi: null as SilinenOge | null,
    // Hızlı önizlemede açık ürünün id'si (kapalıysa null) ve mini sepetin durumu
    onizlemeUrunId: null as number | null,
    miniSepet: false,
    // Küçük ekran (1024px altı) hamburger menüsü
    mobilMenuAcik: false,
    // Küçük ekran filtre paneli (kategori sayfaları)
    filtrePaneliAcik: false
  }),

  actions: {
    hesapAc(gorunum: HesapGorunumu = 'giris') {
      this.gorunum = gorunum
      this.hesapPaneli = true
    },
    hesapKapat() {
      this.hesapPaneli = false
    },
    aramaAc() {
      this.aramaPaneli = true
    },
    aramaKapat() {
      this.aramaPaneli = false
    },
    menuAc(anahtar: MenuAnahtari) {
      this.menuPaneli = anahtar
    },
    menuKapat() {
      this.menuPaneli = null
    },
    sepetPaneliAc(urun: Urun, beden: string) {
      this.eklenen = { urun, beden }
      this.sepetPaneli = true
    },
    sepetPaneliKapat() {
      this.sepetPaneli = false
    },
    silindiGoster(oge: SilinenOge) {
      this.silindi = oge
    },
    silindiKapat() {
      this.silindi = null
    },
    onizlemeAc(urunId: number) {
      this.onizlemeUrunId = urunId
    },
    onizlemeKapat() {
      this.onizlemeUrunId = null
    },
    miniSepetAc() {
      this.miniSepet = true
    },
    miniSepetKapat() {
      this.miniSepet = false
    },
    mobilMenuAc() {
      this.mobilMenuAcik = true
    },
    mobilMenuKapat() {
      this.mobilMenuAcik = false
    },
    filtrePaneliAc() {
      this.filtrePaneliAcik = true
    },
    filtrePaneliKapat() {
      this.filtrePaneliAcik = false
    }
  }
})