export interface KayitliAdres {
  id: string
  ad: string
  soyad: string
  eposta: string
  telKod: string
  telefon: string
  sokak: string
  katDaire: string
  postaKodu: string
  sehir: string
  mahalle: string
}

// Adres formundaki alan adı → hata mesajı
export type AdresHatalari = Partial<Record<keyof KayitliAdres, string>>

// Siparişe yazılan teslimat adresi
export interface Adres {
  adSoyad: string
  telefon: string
  sehir: string
  adres: string
}
