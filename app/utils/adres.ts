import type { KayitliAdres, AdresHatalari } from '~/types/adres'

// Yeni adres için boş form değeri; yalnızca verilen e-posta önceden dolu gelir
export function bosAdres(eposta = ''): KayitliAdres {
  return {
    id: '',
    ad: '',
    soyad: '',
    eposta,
    telKod: '+90',
    telefon: '',
    sokak: '',
    katDaire: '',
    postaKodu: '',
    sehir: '',
    mahalle: ''
  }
}

// Tek alanın hata mesajını döner; geçerliyse boş metin
export function adresAlanHatasi(alan: keyof KayitliAdres, a: KayitliAdres): string {
  switch (alan) {
    case 'ad':
      return a.ad.trim() ? '' : 'Adını yaz.'
    case 'soyad':
      return a.soyad.trim() ? '' : 'Soyadını yaz.'
    case 'eposta':
      return /^\S+@\S+\.\S+$/.test(a.eposta.trim()) ? '' : 'Geçerli bir e-posta gir.'
    case 'telefon':
      return /^\d{10}$/.test(a.telefon) ? '' : 'Telefon 10 haneli olmalı.'
    case 'sokak':
      return a.sokak.trim().length >= 3 ? '' : 'Sokak ve numarayı yaz.'
    case 'postaKodu':
      return /^\d{5}$/.test(a.postaKodu) ? '' : 'Posta kodu 5 haneli olmalı.'
    case 'sehir':
      return a.sehir ? '' : 'Şehir seç.'
    case 'mahalle':
      return a.mahalle.trim() ? '' : 'Mahalleni yaz.'
    default:
      return ''
  }
}

const DOGRULANAN_ALANLAR: (keyof KayitliAdres)[] = [
  'ad', 'soyad', 'eposta', 'telefon', 'sokak', 'postaKodu', 'sehir', 'mahalle'
]

// Tüm alanları denetler; yalnızca hatalı alanlar sonuçta bulunur
export function adresHatalari(a: KayitliAdres): AdresHatalari {
  const sonuc: AdresHatalari = {}
  for (const alan of DOGRULANAN_ALANLAR) {
    const mesaj = adresAlanHatasi(alan, a)
    if (mesaj) sonuc[alan] = mesaj
  }
  return sonuc
}
