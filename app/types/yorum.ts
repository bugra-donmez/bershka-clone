// Firestore `yorumlar/{uid}_{urunId}` dokümanı (kullanıcı başına ürün başına tek yorum)
export interface KullaniciYorumu {
  uid: string
  urunId: number
  puan: number
  baslik: string
  metin: string
  yazar: string
  tarih: string
}

// Yorum formundan gelen alanlar
export interface YorumGirdisi {
  puan: number
  baslik: string
  metin: string
}

// Ürün sayfasında ve hesapta tek biçimde çizilen yorum (API seed yorumu ya da Firestore yorumu)
export interface YorumGorunumu {
  anahtar: string
  puan: number
  baslik: string
  metin: string
  yazar: string
  tarih: string
  kendi: boolean
}

export type YorumSiralamasi = 'en-yeni' | 'puan'

export const YORUM_BASLIK_AZAMI = 80
export const YORUM_METIN_AZAMI = 1000
