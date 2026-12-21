import type { SayfaliYanit } from '../../app/types/api'
import { gecersiz } from './hata'

// Express sorgu değeri string, string[] ya da iç içe nesne olabilir; yalnızca tek string kabul edilir.
export function metinParam(ad: string, deger: unknown, azamiUzunluk = 60): string | undefined {
  if (deger === undefined) return undefined
  if (typeof deger !== 'string') throw gecersiz(`"${ad}" parametresi tek bir metin olmalı.`)
  const kirpilmis = deger.trim()
  if (kirpilmis.length > azamiUzunluk) throw gecersiz(`"${ad}" parametresi en fazla ${azamiUzunluk} karakter olabilir.`)
  return kirpilmis === '' ? undefined : kirpilmis
}

export function secenekParam<T extends string>(ad: string, deger: unknown, izinli: readonly T[]): T | undefined {
  const metin = metinParam(ad, deger)
  if (metin === undefined) return undefined
  const bulunan = izinli.find(i => i === metin)
  if (bulunan === undefined) throw gecersiz(`"${ad}" şunlardan biri olmalı: ${izinli.join(', ')}.`)
  return bulunan
}

export function tamsayiParam(ad: string, deger: unknown, varsayilan: number, alt: number, ust: number): number {
  const metin = metinParam(ad, deger, 12)
  if (metin === undefined) return varsayilan
  if (!/^\d+$/.test(metin)) throw gecersiz(`"${ad}" pozitif bir tam sayı olmalı.`)
  const sayi = Number(metin)
  if (!Number.isSafeInteger(sayi) || sayi < alt || sayi > ust) {
    throw gecersiz(`"${ad}" ${alt} ile ${ust} arasında olmalı.`)
  }
  return sayi
}

export function fiyatParam(ad: string, deger: unknown): number | undefined {
  const metin = metinParam(ad, deger, 12)
  if (metin === undefined) return undefined
  if (!/^\d+(\.\d{1,2})?$/.test(metin)) throw gecersiz(`"${ad}" negatif olmayan bir sayı olmalı.`)
  const sayi = Number(metin)
  if (!Number.isFinite(sayi) || sayi > 1_000_000) throw gecersiz(`"${ad}" en fazla 1000000 olabilir.`)
  return sayi
}

export function mantikParam(ad: string, deger: unknown): boolean | undefined {
  const sonuc = secenekParam(ad, deger, ['true', 'false'] as const)
  return sonuc === undefined ? undefined : sonuc === 'true'
}

// "siyah,gri" → ['siyah', 'gri']
export function listeParam(ad: string, deger: unknown): string[] | undefined {
  const metin = metinParam(ad, deger, 200)
  if (metin === undefined) return undefined
  const parcalar = metin.split(',').map(p => p.trim()).filter(Boolean)
  if (parcalar.length === 0 || parcalar.length > 10) throw gecersiz(`"${ad}" en fazla 10 değer içerebilir.`)
  return parcalar
}

export function sayfalamaParam(sorgu: Record<string, unknown>) {
  return {
    sayfa: tamsayiParam('sayfa', sorgu.sayfa, 1, 1, 100_000),
    sayfaBoyutu: tamsayiParam('sayfaBoyutu', sorgu.sayfaBoyutu, 20, 1, 100)
  }
}

export function sayfala<T>(oge: T[], sayfa: number, sayfaBoyutu: number): SayfaliYanit<T> {
  const toplam = oge.length
  const bas = (sayfa - 1) * sayfaBoyutu
  return {
    veri: oge.slice(bas, bas + sayfaBoyutu),
    toplam,
    sayfa,
    sayfaBoyutu,
    toplamSayfa: Math.ceil(toplam / sayfaBoyutu)
  }
}

// Büyük/küçük harf ve Türkçe karakter farkını yok sayar: "Tişört" → "tisort"
export function normallestir(metin: string): string {
  return metin
    .toLocaleLowerCase('tr')
    .replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g')
    .replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c')
}
