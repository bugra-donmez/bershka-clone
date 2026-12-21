import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import type { ApiUrun, ApiUrunKaydi, Kampanya, Kategori, Magaza, Marka, Yorum } from '../../app/types/katalog'

const VERI_KLASORU = fileURLToPath(new URL('../data/', import.meta.url))

function oku<T>(dosya: string): T {
  return JSON.parse(readFileSync(VERI_KLASORU + dosya, 'utf8')) as T
}

export interface Katalog {
  urunler: ApiUrun[]
  kategoriler: Kategori[]
  markalar: Marka[]
  kampanyalar: Kampanya[]
  yorumlar: Yorum[]
  magazalar: Magaza[]
}

// Kayıttan okuma sırasında türetilen alanlar: tukenBedenler, renkSayisi, kardesler.
// Başlangıç stok haritası (beden → adet) yanıtta `stok` olarak döner; tukenBedenler bu haritadan türetilir.
function urunUret(k: ApiUrunKaydi, ayniModel: ApiUrunKaydi[]): ApiUrun {
  const stok = k.stok
  const kardesler = [...ayniModel].sort((a, b) => a.id - b.id)
  return {
    ...k,
    tukenBedenler: k.bedenler.filter(b => (stok[b] ?? 0) <= 0),
    renkSayisi: kardesler.length,
    kardesler: kardesler.map(x => ({ id: x.id, renk: x.renk, gorsel: x.gorsel }))
  }
}

export function katalogYukle(): Katalog {
  const kayitlar = oku<ApiUrunKaydi[]>('urunler.json').sort((a, b) => a.id - b.id)
  return {
    urunler: kayitlar.map(k => urunUret(k, kayitlar.filter(x => x.model === k.model))),
    kategoriler: oku<Kategori[]>('kategoriler.json'),
    markalar: oku<Marka[]>('markalar.json'),
    kampanyalar: oku<Kampanya[]>('kampanyalar.json'),
    yorumlar: oku<Yorum[]>('yorumlar.json'),
    magazalar: oku<Magaza[]>('magazalar.json')
  }
}
