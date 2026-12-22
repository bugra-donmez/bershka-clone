import type { Urun } from '~/types/urun'
import { normallestir } from '~/utils/arama'

export interface MenuOge {
  ad: string
  slug: string
  kirmizi?: boolean
}

export interface MenuIcerik {
  vurgular: MenuOge[]
  kategoriGruplari: MenuOge[][]
  onerilenler: MenuOge[]
  ozelProjeler: MenuOge[]
}

// "ÇANTA VE CÜZDAN" → "canta-ve-cuzdan"
function slugla(ad: string) {
  return normallestir(ad)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

// Elimizdeki ürün kategorileriyle eşleşenlere elle slug veriyoruz (ceket, mont, tisort...)
const o = (ad: string, slug?: string, kirmizi = false): MenuOge => ({
  ad,
  slug: slug ?? slugla(ad),
  kirmizi
})

export const KADIN_MENU: MenuIcerik = {
  vurgular: [
    o('YENİ'),
    o('GECE SEÇKİSİ', 'party-series'),
    o('SAHNE STİLİ', 'olivia-rodrigo'),
    o('ÖZEL FİYATLAR', undefined, true)
  ],
  kategoriGruplari: [
    [
      o('CEKET'),
      o('SUNİ KÜRK'),
      o('TRENÇKOT VE MONT', 'mont'),
      o('PANTOLON'),
      o('JEAN'),
      o('KAZAK - HIRKA'),
      o('SWEATSHIRT'),
      o('TİŞÖRT'),
      o('TOP VE BODY'),
      o('GÖMLEK - BLUZ'),
      o('ELBİSE VE TULUM'),
      o('CAPRİS VE ŞORT'),
      o('ETEK'),
      o('TOTAL LOOK'),
      o('GENÇ SEÇKİ', 'bsk-teen')
    ],
    [o('AYAKKABI'), o('ÇANTA VE CÜZDAN'), o('ATKILAR VE BERE'), o('AKSESUAR')]
  ],
  onerilenler: [
    o('ÇOK SATANLAR'),
    o('ÖRGÜ GİYİM'),
    o('AKTİF GİYİM', 'bershka-active'),
    o('RETRO SEÇKİ', 'juicy-couture-x-bershka'),
    o('ÖZEL SEÇKİ', 'collaborations'),
    o('KOMBİN FIRSATI %', 'combo-wins')
  ],
  ozelProjeler: [o('MÜZİK KÖŞESİ', 'bershka-music')]
}

export const ERKEK_MENU: MenuIcerik = {
  vurgular: [
    o('YENİ'),
    o('HAFTA SONU SEÇKİSİ', 'mw-koleksiyonu'),
    o('ÖZEL FİYATLAR', undefined, true)
  ],
  kategoriGruplari: [
    [
      o('HEPSİ'),
      o('CEKET - KABAN', 'ceket'),
      o('ŞİŞME MONT', 'mont'),
      o('JEAN'),
      o('PANTOLON'),
      o('TRİKO'),
      o('SWEATSHIRT'),
      o('T-SHİRT VE POLO YAKA T-SHİRT', 'tisort'),
      o('EŞOFMAN TAKIMI'),
      o('GÖMLEK'),
      o('İKİLİ TAKIM', 'twin-sets'),
      o('ŞORT')
    ],
    [o('AYAKKABI'), o('AKSESUAR')]
  ],
  onerilenler: [
    o('ÖZEL SEÇKİ', 'collaborations'),
    o('ÇOK SATANLAR'),
    o('KOMBİN FIRSATI %', 'combo-wins'),
    o('SINIRLI SERİ', 'out-of-core'),
    o('EDİTÖRÜN SEÇİMİ', 'curated-by')
  ],
  ozelProjeler: [o('MÜZİK KÖŞESİ', 'bershka-music')]
}

// Ana sayfadaki büyük kategori görselleri.
// Erkek: ekran görüntüsünden. Kadın: görmedim, geçici.
export const ERKEK_VITRIN: MenuOge[] = [o('JEAN'), o('CEKET - KABAN', 'ceket'), o('PANTOLON'), o('TRİKO')]
export const KADIN_VITRIN: MenuOge[] = [o('CEKET'), o('PANTOLON'), o('JEAN'), o('KAZAK - HIRKA')]

export function cinsiyeteUygun(urun: Urun, cinsiyet: string) {
  return urun.cinsiyet === cinsiyet || urun.cinsiyet === 'unisex'
}

// Slug'a karşılık gelen menü yazısını bulur: "ceket" → "CEKET - KABAN"
export function menuBaslikBul(cinsiyet: 'kadin' | 'erkek', slug: string) {
  const menu = cinsiyet === 'kadin' ? KADIN_MENU : ERKEK_MENU
  const tum = [
    ...menu.vurgular,
    ...menu.kategoriGruplari.flat(),
    ...menu.onerilenler,
    ...menu.ozelProjeler
  ]
  return tum.find(m => m.slug === slug)?.ad ?? slug.toLocaleUpperCase('tr')
}