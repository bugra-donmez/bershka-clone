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
