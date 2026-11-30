interface Bilesim {
  bolum: string
  icerik: string
}

interface BakimOgesi {
  ikon: 'yika' | 'agartma' | 'utu' | 'kurutma' | 'kuru'
  metin: string
}

type OlcuTablosu = Record<string, Record<string, number>>

interface RenkDetay {
  tukenBedenler?: string[]
  tukenBoylar?: string[]
  referans?: string
}

interface ModelDetay {
  boylar?: string[]
  modelBoyu?: string
  bilesim?: Bilesim[]
  bakim?: BakimOgesi[]
  uretimYeri?: string
  olculer?: OlcuTablosu
  renkler?: Record<string, RenkDetay>
}

const HARF = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL']
const ALT_GIYIM = ['pantolon', 'jean', 'sort', 'etek', 'capris-ve-sort']

const VARSAYILAN_BAKIM: BakimOgesi[] = [
  { ikon: 'yika', metin: "40°C'de hassas programda makinede yıkama" },
  { ikon: 'agartma', metin: 'Ağartıcı kullanma' },
  { ikon: 'utu', metin: "En fazla 150°C'de ütüleme" },
  { ikon: 'kurutma', metin: 'Kurutma makinesinde kurutma' },
  { ikon: 'kuru', metin: 'Kuru temizleme yapılabilir' }
]

const VARSAYILAN_BILESIM: Record<string, Bilesim[]> = {
  jean: [{ bolum: 'DIŞ', icerik: '100% pamuk' }],
  pantolon: [{ bolum: 'DIŞ', icerik: '%98 pamuk, %2 elastan' }],
  tisort: [{ bolum: 'DIŞ', icerik: '100% pamuk' }],
  sweatshirt: [{ bolum: 'DIŞ', icerik: '%80 pamuk, %20 polyester' }],
  triko: [{ bolum: 'DIŞ', icerik: '%60 akrilik, %40 yün' }],
  'kazak-hirka': [{ bolum: 'DIŞ', icerik: '%60 akrilik, %40 yün' }],
  ceket: [{ bolum: 'DIŞ', icerik: '100% polyester' }],
  mont: [{ bolum: 'DIŞ', icerik: '100% polyester' }]
}

// Model başına elle girilen ayrıntılar. Anahtar, urunler.ts'teki model('anahtar', ...) adıdır.
// Burada olmayan model varsayılan değerleri alır. Bir ürünün boyunu, bileşimini ya da
// tükenen bedenini değiştirmek için sadece buraya satır eklemen yeterli.
export const MODEL_DETAY: Record<string, ModelDetay> = {
  'jean-super-baggy': {
    
    modelBoyu: '1,88 m',
    uretimYeri: 'Mısır, Pakistan',
    boylar: ['REGULAR', 'TALL'],
    renkler: {
      Mavi: { tukenBedenler: ['38'], tukenBoylar: ['TALL'] },
      Siyah: { referans: '3379/054/432' }
    }
  },
  'jean-flare': {
    boylar: ['PETİTE', 'REGULAR', 'TALL'],
    modelBoyu: '1,75 m',
    renkler: { Siyah: { tukenBoylar: ['TALL'] } }
  },
  'pantolon-barrel': {
    boylar: ['PETİTE', 'REGULAR', 'TALL'],
    modelBoyu: '1,78 m',
    renkler: { Gri: { tukenBoylar: ['PETİTE'] } }
  },
  'ceket-sisme': {
    bilesim: [
      { bolum: 'DIŞ', icerik: '100% polyester' },
      { bolum: 'ASTAR', icerik: '100% polyester' },
      { bolum: 'DOLGU', icerik: '100% polyester' }
    ]
  },
  'ceket-sisme-kurk': {
    bilesim: [
      { bolum: 'DIŞ', icerik: '100% polyester' },
      { bolum: 'ASTAR', icerik: '100% polyester' },
      { bolum: 'DOLGU', icerik: '100% polyester' }
    ]
  },
  'trenckot-soft': {
    bilesim: [
      { bolum: 'DIŞ', icerik: '%70 polyester, %30 yün' },
      { bolum: 'ASTAR', icerik: '100% polyester' }
    ]
  },
  'ceket-oversize': { renkler: { Gri: { tukenBedenler: ['S'] } } },
  'tisort-basic': { renkler: { Siyah: { tukenBedenler: ['XS', 'XL'] } } },
  sneaker: { renkler: { Beyaz: { tukenBedenler: ['39'] } } }
}

// Her beden için örnek ölçü satırları üretir. Sonuç kayda yazılır.
// Tek bedenli ürünlerde (çanta, aksesuar) tablo yoktur.
export function olcuTablosuUret(kategori: string, bedenler: string[]): OlcuTablosu | undefined {
  if (bedenler.includes('Tek Beden')) return undefined

  const tablo: OlcuTablosu = {}

  for (const b of bedenler) {
    const sira = HARF.indexOf(b)
    const sayi = Number(b)
    if (sira === -1 && Number.isNaN(sayi)) continue

    if (kategori === 'ayakkabi') {
      tablo[b] = { 'Ayak uzunluğu': Math.round((sayi / 1.5 - 1.5) * 10) / 10 }
    } else if (ALT_GIYIM.includes(kategori)) {
      const bel = sira > -1 ? 62 + sira * 4 : 2 * sayi - 4
      tablo[b] = { 'Bel çevresi': bel, 'Basen çevresi': bel + 24 }
    } else {
      const gogus = sira > -1 ? 80 + sira * 4 : 2 * sayi + 12
      tablo[b] = { 'Göğüs çevresi': gogus, 'Bel çevresi': gogus - 14 }
    }
  }

  return Object.keys(tablo).length ? tablo : undefined
}

// Bir ilanın ayrıntı alanlarını döndürür. urunler.ts bunları ilan kaydına yazar.
export function detayUret(
  t: { model: string; kategori: string; renk: string; bedenler: string[] },
  id: number
) {
  const m = MODEL_DETAY[t.model] ?? {}
  const r = m.renkler?.[t.renk] ?? {}

  return {
    referans: r.referans ?? `${4000 + id * 7}/${300 + id}/${400 + id * 3}`,
    tukenBedenler: r.tukenBedenler ?? [],
    boylar: m.boylar,
    tukenBoylar: r.tukenBoylar ?? [],
    modelBoyu: m.modelBoyu,
    bilesim: m.bilesim ?? VARSAYILAN_BILESIM[t.kategori] ?? [{ bolum: 'DIŞ', icerik: '100% polyester' }],
    bakim: m.bakim ?? VARSAYILAN_BAKIM,
    uretimYeri: m.uretimYeri ?? 'Türkiye',
    olculer: m.olculer ?? olcuTablosuUret(t.kategori, t.bedenler)
  }
}