export interface RenkSecenegi {
  id: number
  renk: string
  gorsel: string
}

export interface Bilesim {
  bolum: string
  icerik: string
}

export interface BakimOgesi {
  ikon: 'yika' | 'agartma' | 'utu' | 'kurutma' | 'kuru'
  metin: string
}

// { '34': { 'Bel çevresi': 66, 'Basen çevresi': 90 }, ... }
export type OlcuTablosu = Record<string, Record<string, number>>

export interface Urun {
  id: number
  model: string
  ad: string
  fiyat: number
  eskiFiyat?: number
  kategori: string
  cinsiyet: 'kadin' | 'erkek' | 'unisex'
  yeni?: boolean
  etiket?: string
  alt?: string[]
  gorsel: string
  gorseller: string[]
  bedenler: string[]
  tukenBedenler: string[]
  boylar?: string[]
  tukenBoylar: string[]
  modelBoyu?: string
  referans: string
  bilesim: Bilesim[]
  bakim: BakimOgesi[]
  uretimYeri?: string
  olculer?: OlcuTablosu
  renk: string
  renkSayisi: number
  kardesler: RenkSecenegi[]
}