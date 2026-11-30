import { defineStore } from 'pinia'
import type { TeslimatAnahtari } from '~/utils/teslimat'

export type Adim = 'gonderi' | 'adres' | 'odeme' | 'kart' | 'ozet'
export type OdemeTuru = 'kart' | 'giftcard' | 'incard' | 'troy'

export interface KartBilgisi {
  tur: OdemeTuru
  marka: string
  son4: string
}

export interface MagazaSecimi {
  ad: string
  adres: string
}

export const useOdemeStore = defineStore('odeme', {
  state: () => ({
    adim: 'gonderi' as Adim,
    yontem: '' as TeslimatAnahtari | '',
    adresId: '',
    magaza: null as MagazaSecimi | null,
    odemeTuru: '' as OdemeTuru | '',
    kartBilgisi: null as KartBilgisi | null,
    taksit: '' as '' | 'tek' | '3',
    bitti: false
  }),

  actions: {
    sifirla() {
      this.adim = 'gonderi'
      this.yontem = ''
      this.adresId = ''
      this.magaza = null
      this.odemeTuru = ''
      this.kartBilgisi = null
      this.taksit = ''
      this.bitti = false
    }
  }
})