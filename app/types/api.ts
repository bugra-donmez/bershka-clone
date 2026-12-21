// Express API'nin ortak yanıt biçimleri.
export interface SayfaliYanit<T> {
  veri: T[]
  toplam: number
  sayfa: number
  sayfaBoyutu: number
  toplamSayfa: number
}

export type ApiHataKodu = 'GECERSIZ_ISTEK' | 'BULUNAMADI' | 'SUNUCU_HATASI'

export interface ApiHata {
  hata: {
    kod: ApiHataKodu
    mesaj: string
  }
}
