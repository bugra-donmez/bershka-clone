import type { Urun } from '~/types/urun'

// Firestore'a yazılan ürün kaydı. tukenBedenler, renkSayisi ve kardesler
// kayda yazılmaz; API okuma sırasında üretir.
export type UrunKaydi = Omit<Urun, 'tukenBedenler' | 'renkSayisi' | 'kardesler'> & {
  stok: Record<string, number>
}

const VARSAYILAN_BAKIM: UrunKaydi['bakim'] = [
  { ikon: 'yika', metin: "40°C'de hassas programda makinede yıkama" },
  { ikon: 'agartma', metin: 'Ağartıcı kullanma' },
  { ikon: 'utu', metin: "En fazla 150°C'de ütüleme" },
  { ikon: 'kurutma', metin: 'Kurutma makinesinde kurutma' },
  { ikon: 'kuru', metin: 'Kuru temizleme yapılabilir' }
]

const VARSAYILAN_OLCULER: UrunKaydi['olculer'] = {
  XS: { 'Göğüs çevresi': 84, 'Bel çevresi': 70 },
  S: { 'Göğüs çevresi': 88, 'Bel çevresi': 74 },
  M: { 'Göğüs çevresi': 92, 'Bel çevresi': 78 },
  L: { 'Göğüs çevresi': 96, 'Bel çevresi': 82 },
  XL: { 'Göğüs çevresi': 100, 'Bel çevresi': 86 }
}

// Tohumlama sayfası bu iki kaydı urunler/{String(id)} altına yazar.
export const TOHUM_URUNLER: UrunKaydi[] = [
  {
    id: 1,
    model: 'ceket-oversize',
    ad: 'Oversize Ceket',
    fiyat: 1299,
    kategori: 'ceket',
    cinsiyet: 'erkek',
    renk: 'Siyah',
    yeni: true,
    bedenler: ['XS', 'S', 'M', 'L', 'XL'],
    stok: { XS: 5, S: 2, M: 3, L: 0, XL: 4 },
    gorsel: 'https://placehold.co/400x600/222222/ffffff?text=ceket',
    gorseller: [1, 2, 3, 4, 5].map(n => `https://placehold.co/600x900/222222/ffffff?text=ceket+${n}`),
    referans: '4007/301/403',
    tukenBoylar: [],
    bilesim: [{ bolum: 'DIŞ', icerik: '100% polyester' }],
    bakim: VARSAYILAN_BAKIM,
    uretimYeri: 'Türkiye',
    olculer: VARSAYILAN_OLCULER
  },
  {
    id: 164,
    model: 'sweatshirt-crop',
    ad: 'Crop Sweatshirt',
    fiyat: 599,
    kategori: 'sweatshirt',
    cinsiyet: 'kadin',
    renk: 'Gri',
    alt: ['baskili'],
    bedenler: ['XS', 'S', 'M', 'L', 'XL'],
    stok: { XS: 4, S: 4, M: 4, L: 4, XL: 4 },
    gorsel: 'https://placehold.co/400x600/9a9a9a/ffffff?text=sweatshirt',
    gorseller: [1, 2, 3, 4, 5].map(n => `https://placehold.co/600x900/9a9a9a/ffffff?text=sweatshirt+${n}`),
    referans: '5148/464/892',
    tukenBoylar: [],
    bilesim: [{ bolum: 'DIŞ', icerik: '%80 pamuk, %20 polyester' }],
    bakim: VARSAYILAN_BAKIM,
    uretimYeri: 'Türkiye',
    olculer: VARSAYILAN_OLCULER
  }
]
