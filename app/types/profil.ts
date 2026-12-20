export interface Fatura {
  tur: 'ozel' | 'sirket'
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

export interface Profil {
  ad: string
  soyad: string
  dogum: string
  tercih: 'kadin' | 'erkek' | ''
  fatura: Fatura
}
