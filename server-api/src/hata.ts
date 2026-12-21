import type { ApiHata, ApiHataKodu } from '../../app/types/api'

// İstemciye gösterilebilen hata. Beklenmeyen hatalar bu sınıftan değildir ve 500 olarak çevrilir.
export class ApiHatasi extends Error {
  constructor(
    readonly durum: 400 | 404,
    readonly kod: ApiHataKodu,
    mesaj: string
  ) {
    super(mesaj)
  }
}

export const gecersiz = (mesaj: string) => new ApiHatasi(400, 'GECERSIZ_ISTEK', mesaj)
export const bulunamadi = (mesaj: string) => new ApiHatasi(404, 'BULUNAMADI', mesaj)

export function hataGovdesi(kod: ApiHataKodu, mesaj: string): ApiHata {
  return { hata: { kod, mesaj } }
}
