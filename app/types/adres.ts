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

// Siparişe yazılan teslimat adresi
export interface Adres {
  adSoyad: string
  telefon: string
  sehir: string
  adres: string
}
