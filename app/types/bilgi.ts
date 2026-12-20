export type BaseTextareaVariant = 'sayfa' | 'alan'

export type BilgiSayfaAnahtar =
  | 'hakkimizda'
  | 'sss'
  | 'iletisim'
  | 'gizlilik'
  | 'iade-kosullari'
  | 'kullanim-kosullari'

export interface BilgiBolum {
  baslik: string
  paragraflar: string[]
}

export interface SssMadde {
  soru: string
  cevap: string
}

export interface BilgiSayfaVerisi {
  anahtar: BilgiSayfaAnahtar
  yol: string
  menuAd: string
  baslik: string
  aciklama: string
  bolumler: BilgiBolum[]
  sorular?: SssMadde[]
}

export interface BilgiBaglanti {
  yol: string
  ad: string
}

export interface IletisimForm {
  ad: string
  email: string
  konu: string
  mesaj: string
}

export type IletisimHata = Partial<Record<keyof IletisimForm, string>>

export interface FormSecenek {
  deger: string
  ad: string
}
