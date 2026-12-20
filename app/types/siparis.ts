import type { Adres } from './adres'
import type { SepetKalemi } from './sepet'

export interface SiparisKalemi {
  urunId: number
  ad: string
  fiyat: number
  beden: string
  renk: string
  adet: number
  gorsel: string
}

export interface TeslimatBilgisi {
  yontem: string
  baslik: string
  ucret: number
  magaza: string | null
}

export interface OdemeKaydi {
  tur: string
  marka: string
  taksit: number
}

export interface Siparis {
  id: string
  kullaniciId: string
  tarih: string
  urunler: SiparisKalemi[]
  adres: Adres
  altToplam?: number
  kargo?: number
  toplam: number
  teslimat?: TeslimatBilgisi
  odeme?: OdemeKaydi
  durum: string
  iadeTarihi?: string
}

export interface SiparisGirdisi {
  kalemler: SepetKalemi[]
  adres: Adres
  altToplam: number
  kargo: number
  toplam: number
  teslimat: TeslimatBilgisi
  odeme: OdemeKaydi
}
