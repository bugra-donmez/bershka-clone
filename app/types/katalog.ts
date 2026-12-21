import type { Urun } from './urun'

// API'nin döndürdüğü ürün: Urun ile aynı şekil + marka slug'ı + BAŞLANGIÇ stok haritası (beden → adet).
// Stok haritası yalnızca gösterim içindir; sipariş ve iade stoğu Firestore'da ayrıca tutulur.
export type ApiUrun = Urun & { marka: string, stok: StokHaritasi }

// beden → adet
export type StokHaritasi = Record<string, number>

// Firestore `stoklar/{urunId}` dokümanı
export interface StokKaydi {
  stok: StokHaritasi
}

// API'nin JSON dosyasında tuttuğu ürün kaydı. tukenBedenler, renkSayisi ve
// kardesler kayda yazılmaz, okuma sırasında stoktan ve model alanından türetilir.
export type ApiUrunKaydi = Omit<ApiUrun, 'tukenBedenler' | 'renkSayisi' | 'kardesler'>

// `/api/urunler?siralama=` değerleri
export type UrunSiralama = 'yeni' | 'fiyat-artan' | 'fiyat-azalan' | 'ad'

export interface Kategori {
  slug: string
  ad: string
  cinsiyetler: Array<'kadin' | 'erkek'>
  gorsel: string
  urunSayisi: number
}

export interface Marka {
  slug: string
  ad: string
  aciklama: string
  logo: string
  urunSayisi: number
}

export interface Kampanya {
  id: number
  slug: string
  baslik: string
  aciklama: string
  gorsel: string
  baslangic: string
  bitis: string
  cinsiyet?: 'kadin' | 'erkek'
}

export interface Yorum {
  id: number
  urunId: number
  puan: number
  baslik: string
  metin: string
  yazar: string
  tarih: string
}

export interface Magaza {
  id: number
  ad: string
  sehir: string
  ilce: string
  adres: string
  telefon: string
  saatler: string
}
