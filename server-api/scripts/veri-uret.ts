// Deterministik veri üretimi: `npm run api:veri`. Aynı betik her zaman aynı JSON'u üretir.
// Tüm ad, adres, telefon ve yorum metinleri uydurmadır; gerçek marka ya da kişi yoktur.
import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import type { BakimOgesi, Bilesim, OlcuTablosu } from '../../app/types/urun'
import type { ApiUrunKaydi, Kampanya, Kategori, Magaza, Marka, Yorum } from '../../app/types/katalog'
import { TOHUM_URUNLER } from '../../app/utils/tohum-veri'
import { renkKodu } from '../../app/utils/renk'

// ---------- yardımcılar ----------
function rastgeleUretici(tohum: number) {
  let a = tohum
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const rnd = rastgeleUretici(20260101)
const tamsayi = (alt: number, ust: number) => alt + Math.floor(rnd() * (ust - alt + 1))
function sec<T>(dizi: readonly T[]): T {
  const oge = dizi[Math.floor(rnd() * dizi.length)]
  if (oge === undefined) throw new Error('Boş dizi')
  return oge
}
function karistir<T>(dizi: readonly T[]): T[] {
  const kopya = [...dizi]
  for (let i = kopya.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    const gecici = kopya[i] as T
    kopya[i] = kopya[j] as T
    kopya[j] = gecici
  }
  return kopya
}
function slugla(metin: string) {
  return metin
    .toLocaleLowerCase('tr')
    .replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g')
    .replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}
function yazimRengi(hex: string) {
  const n = parseInt(hex.slice(1), 16)
  const parlaklik = (((n >> 16) & 255) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000
  return parlaklik > 150 ? '222222' : 'ffffff'
}
function gorselUrl(renk: string, boyut: '400x600' | '600x900', yazi: string) {
  const hex = renkKodu(renk)
  return `https://placehold.co/${boyut}/${hex.slice(1)}/${yazimRengi(hex)}?text=${yazi}`
}

// ---------- kategoriler (slug'lar app/utils/menu.ts ve alt-sekmeler.ts ile uyumlu) ----------
type Cinsiyet = 'kadin' | 'erkek'
interface KategoriTanim {
  slug: string
  ad: string
  tekAd: string
  cinsiyetler: Cinsiyet[]
  fiyat: [number, number]
  beden: 'harf' | 'sayi' | 'ayakkabi' | 'tek'
  boylu: boolean
  isimler: string[]
  bilesim: string[]
}

const KATEGORILER: KategoriTanim[] = [
  { slug: 'tisort', ad: 'Tişört', tekAd: 'Tişört', cinsiyetler: ['kadin', 'erkek'], fiyat: [249, 549], beden: 'harf', boylu: false,
    isimler: ['Basic', 'Boxy', 'Çizgili', 'Grafik', 'Nakışlı', 'Slim', 'Uzun Kollu', 'Yıkamalı'], bilesim: ['%100 pamuk', '%95 pamuk, %5 elastan'] },
  { slug: 'sweatshirt', ad: 'Sweatshirt', tekAd: 'Sweatshirt', cinsiyetler: ['kadin', 'erkek'], fiyat: [499, 899], beden: 'harf', boylu: false,
    isimler: ['Kapüşonlu', 'Fermuarlı', 'Baskılı', 'Basic', 'Yarım Fermuarlı', 'Vintage'], bilesim: ['%80 pamuk, %20 polyester', '%100 pamuk'] },
  { slug: 'gomlek', ad: 'Gömlek', tekAd: 'Gömlek', cinsiyetler: ['erkek'], fiyat: [449, 799], beden: 'harf', boylu: false,
    isimler: ['Oxford', 'Keten Etkili', 'Kareli', 'Çizgili', 'Poplin', 'Denim'], bilesim: ['%100 pamuk', '%55 keten, %45 pamuk'] },
  { slug: 'ceket', ad: 'Ceket', tekAd: 'Ceket', cinsiyetler: ['kadin', 'erkek'], fiyat: [899, 1799], beden: 'harf', boylu: false,
    isimler: ['Bomber', 'Blazer', 'Denim', 'Suni Deri', 'Harrington', 'Çift Düğmeli'], bilesim: ['%100 polyester', '%65 polyester, %35 viskon'] },
  { slug: 'mont', ad: 'Mont', tekAd: 'Mont', cinsiyetler: ['kadin', 'erkek'], fiyat: [1299, 2499], beden: 'harf', boylu: false,
    isimler: ['Şişme', 'Parka', 'Kapüşonlu', 'Kısa', 'Yüksek Yakalı', 'Kaban'], bilesim: ['%100 polyester', '%100 naylon'] },
  { slug: 'jean', ad: 'Jean', tekAd: 'Jean', cinsiyetler: ['kadin', 'erkek'], fiyat: [699, 1399], beden: 'sayi', boylu: true,
    isimler: ['Baggy', 'Straight', 'Wide Leg', 'Skinny', 'Barrel', 'Palazzo'], bilesim: ['%100 pamuk', '%98 pamuk, %2 elastan'] },
  { slug: 'pantolon', ad: 'Pantolon', tekAd: 'Pantolon', cinsiyetler: ['kadin', 'erkek'], fiyat: [599, 1199], beden: 'sayi', boylu: true,
    isimler: ['Jogger', 'Kargo', 'Kumaş', 'Paraşüt', 'Pileli', 'Eşofman'], bilesim: ['%100 polyester', '%70 viskon, %30 polyester'] },
  { slug: 'sort', ad: 'Şort', tekAd: 'Şort', cinsiyetler: ['erkek'], fiyat: [349, 699], beden: 'sayi', boylu: false,
    isimler: ['Baggy', 'Jogging', 'Skater', 'Kargo', 'Bermuda'], bilesim: ['%100 pamuk', '%100 polyester'] },
  { slug: 'ayakkabi', ad: 'Ayakkabı', tekAd: 'Ayakkabı', cinsiyetler: ['kadin', 'erkek'], fiyat: [799, 1999], beden: 'ayakkabi', boylu: false,
    isimler: ['Spor', 'Bot', 'Mokasen', 'Skate', 'Platform', 'Sneaker'], bilesim: ['%100 poliüretan'] },
  { slug: 'aksesuar', ad: 'Aksesuar', tekAd: 'Aksesuar', cinsiyetler: ['kadin', 'erkek'], fiyat: [149, 449], beden: 'tek', boylu: false,
    isimler: ['Bere', 'Kemer', 'Sırt Çantası', 'Atkı', 'Şapka', 'Cüzdan'], bilesim: ['%100 polyester', '%100 akrilik'] }
]

const ONEKLER = ['Kuzey', 'Atlas', 'Gece', 'Sahil', 'Orman', 'Şehir', 'Bulut', 'Tuz', 'Rüzgar', 'Kıyı', 'Ada', 'Vadi']

const RENKLER = ['Siyah', 'Gri', 'Haki', 'Mavi', 'Açık Mavi', 'Beyaz', 'Pembe', 'Lacivert', 'Bordo', 'Ekru', 'Bej', 'Kahverengi']

const MARKALAR: Array<Omit<Marka, 'urunSayisi'>> = [
  { slug: 'lumora', ad: 'Lumora', aciklama: 'Günlük giyim için sade ve rahat kesimler.', logo: 'https://placehold.co/200x80/111111/ffffff?text=LUMORA' },
  { slug: 'kuzey-hatti', ad: 'Kuzey Hattı', aciklama: 'Soğuk günlerin dış giyim koleksiyonu.', logo: 'https://placehold.co/200x80/1f2a44/ffffff?text=KUZEY+HATTI' },
  { slug: 'ardic-atolye', ad: 'Ardıç Atölye', aciklama: 'Küçük seriler, doğal dokular.', logo: 'https://placehold.co/200x80/6b705c/ffffff?text=ARDIC' },
  { slug: 'sokak-dili', ad: 'Sokak Dili', aciklama: 'Baskılı ve bol kesimli sokak stili.', logo: 'https://placehold.co/200x80/d62828/ffffff?text=SOKAK+DILI' },
  { slug: 'gece-yarisi', ad: 'Gece Yarısı', aciklama: 'Koyu tonlar, akşam çıkışları için parçalar.', logo: 'https://placehold.co/200x80/000000/ffffff?text=GECE+YARISI' },
  { slug: 'tasra-denim', ad: 'Taşra Denim', aciklama: 'Yıkamalı denim ve işçi giyimi.', logo: 'https://placehold.co/200x80/3b6ea8/ffffff?text=TASRA+DENIM' },
  { slug: 'nova-basic', ad: 'Nova Basic', aciklama: 'Her gardıroba uyan temel parçalar.', logo: 'https://placehold.co/200x80/e8e0cf/222222?text=NOVA+BASIC' },
  { slug: 'yesil-vadi', ad: 'Yeşil Vadi', aciklama: 'Açık hava ve rahat giyim.', logo: 'https://placehold.co/200x80/2f6b4f/ffffff?text=YESIL+VADI' }
]

const VARSAYILAN_BAKIM: BakimOgesi[] = [
  { ikon: 'yika', metin: "40°C'de hassas programda makinede yıkama" },
  { ikon: 'agartma', metin: 'Ağartıcı kullanma' },
  { ikon: 'utu', metin: "En fazla 150°C'de ütüleme" },
  { ikon: 'kurutma', metin: 'Kurutma makinesinde kurutma' },
  { ikon: 'kuru', metin: 'Kuru temizleme yapılabilir' }
]

// ---------- ürünler ----------
function bedenlerVeOlculer(kat: KategoriTanim): { bedenler: string[], olculer?: OlcuTablosu } {
  if (kat.beden === 'harf') {
    const bedenler = ['XS', 'S', 'M', 'L', 'XL']
    const olculer: OlcuTablosu = {}
    bedenler.forEach((b, i) => { olculer[b] = { 'Göğüs çevresi': 84 + i * 4, 'Bel çevresi': 70 + i * 4 } })
    return { bedenler, olculer }
  }
  if (kat.beden === 'sayi') {
    const bedenler = ['34', '36', '38', '40', '42', '44']
    const olculer: OlcuTablosu = {}
    bedenler.forEach((b, i) => { olculer[b] = { 'Bel çevresi': 66 + i * 4, 'Basen çevresi': 90 + i * 4 } })
    return { bedenler, olculer }
  }
  if (kat.beden === 'ayakkabi') return { bedenler: ['38', '39', '40', '41', '42', '43', '44'] }
  return { bedenler: ['Tek Beden'] }
}

const urunler: ApiUrunKaydi[] = TOHUM_URUNLER.map((u, i) => ({ ...u, marka: i === 0 ? 'kuzey-hatti' : 'lumora' }))

const kullanilanModeller = new Set(urunler.map(u => u.model))
const HEDEF_URUN = 100
let sonrakiId = 2
let kategoriSirasi = 0

while (urunler.length < HEDEF_URUN) {
  const kat = KATEGORILER[kategoriSirasi % KATEGORILER.length] as KategoriTanim
  kategoriSirasi++
  const cinsiyet: Cinsiyet = sec(kat.cinsiyetler)
  const ad = `${sec(ONEKLER)} ${sec(kat.isimler)} ${kat.tekAd}`
  const model = slugla(ad)
  if (kullanilanModeller.has(model)) continue
  kullanilanModeller.add(model)

  const { bedenler, olculer } = bedenlerVeOlculer(kat)
  const [altFiyat, ustFiyat] = kat.fiyat
  const eskiMi = rnd() < 0.25
  const normalFiyat = Math.round(tamsayi(altFiyat, ustFiyat) / 50) * 50 - 1
  const fiyat = eskiMi ? Math.round((normalFiyat * tamsayi(60, 80)) / 100 / 10) * 10 - 1 : normalFiyat
  const yeni = !eskiMi && rnd() < 0.3
  const marka = kat.slug === 'jean' && rnd() < 0.6 ? 'tasra-denim' : sec(MARKALAR).slug
  const renkAdedi = tamsayi(1, 3)
  const renkler = karistir(RENKLER).slice(0, renkAdedi)
  const referansOn = tamsayi(1000, 9999)
  const bilesim: Bilesim[] = [{ bolum: 'DIŞ', icerik: sec(kat.bilesim) }]

  for (const renk of renkler) {
    if (urunler.length >= HEDEF_URUN) break
    const id = sonrakiId++
    const stok: Record<string, number> = {}
    for (const b of bedenler) stok[b] = tamsayi(0, 6)
    const kayit: ApiUrunKaydi = {
      id,
      model,
      ad,
      fiyat,
      ...(eskiMi ? { eskiFiyat: normalFiyat } : {}),
      kategori: kat.slug,
      cinsiyet,
      ...(yeni ? { yeni: true } : {}),
      gorsel: gorselUrl(renk, '400x600', slugla(ad)),
      gorseller: [1, 2, 3, 4].map(n => gorselUrl(renk, '600x900', `${slugla(ad)}+${n}`)),
      bedenler,
      stok,
      tukenBoylar: [],
      ...(kat.boylu ? { boylar: ['Kısa', 'Normal', 'Uzun'] } : {}),
      ...(kat.beden === 'harf' ? { modelBoyu: cinsiyet === 'kadin' ? '1,76 m' : '1,88 m' } : {}),
      referans: `${referansOn}/${tamsayi(100, 999)}/${tamsayi(100, 999)}`,
      bilesim,
      bakim: kat.beden === 'ayakkabi' || kat.beden === 'tek' ? [] : VARSAYILAN_BAKIM,
      uretimYeri: sec(['Türkiye', 'Portekiz', 'Bangladeş']),
      ...(olculer ? { olculer } : {}),
      renk,
      marka
    }
    urunler.push(kayit)
  }
}

// Tükenmiş (tüm bedenler 0) ve tek bedenle kalmış örnekler. id 1 ve 164 dokunulmaz.
const degisebilir = urunler.filter(u => u.id !== 1 && u.id !== 164 && u.kategori !== 'aksesuar')
const karisik = karistir(degisebilir)
for (const u of karisik.slice(0, 7)) for (const b of u.bedenler) u.stok[b] = 0
for (const u of karisik.slice(7, 13)) {
  const kalan = sec(u.bedenler)
  for (const b of u.bedenler) u.stok[b] = b === kalan ? tamsayi(1, 3) : 0
}
// Bir boyu tükenmiş örnekler
for (const u of urunler.filter(x => x.boylar).slice(0, 4)) u.tukenBoylar = ['Uzun']

// ---------- kategoriler ve markalar ----------
const kategoriler: Kategori[] = KATEGORILER.map(k => ({
  slug: k.slug,
  ad: k.ad,
  cinsiyetler: k.cinsiyetler,
  gorsel: `https://placehold.co/600x800/222222/ffffff?text=${slugla(k.ad)}`,
  urunSayisi: urunler.filter(u => u.kategori === k.slug).length
}))
const markalar: Marka[] = MARKALAR.map(m => ({ ...m, urunSayisi: urunler.filter(u => u.marka === m.slug).length }))

// ---------- kampanyalar ----------
const kampanyalar: Kampanya[] = [
  { id: 1, slug: 'sezon-sonu', baslik: 'Sezon sonu fırsatları', aciklama: 'Seçili ürünlerde indirim.', gorsel: 'https://placehold.co/1200x500/d62828/ffffff?text=sezon+sonu', baslangic: '2026-01-05', bitis: '2026-02-28' },
  { id: 2, slug: 'yeni-sezon-kadin', baslik: 'Yeni sezon kadın', aciklama: 'Yeni gelen kadın parçaları.', gorsel: 'https://placehold.co/1200x500/e8a0b4/222222?text=yeni+sezon+kadin', baslangic: '2026-03-01', bitis: '2026-05-31', cinsiyet: 'kadin' },
  { id: 3, slug: 'yeni-sezon-erkek', baslik: 'Yeni sezon erkek', aciklama: 'Yeni gelen erkek parçaları.', gorsel: 'https://placehold.co/1200x500/1f2a44/ffffff?text=yeni+sezon+erkek', baslangic: '2026-03-01', bitis: '2026-05-31', cinsiyet: 'erkek' },
  { id: 4, slug: 'denim-haftasi', baslik: 'Denim haftası', aciklama: 'Jean ve denim ceketlerde özel fiyatlar.', gorsel: 'https://placehold.co/1200x500/3b6ea8/ffffff?text=denim+haftasi', baslangic: '2026-06-01', bitis: '2026-06-14' }
]

// ---------- yorumlar (60) ----------
const YAZARLAR = ['Deniz A.', 'Mert K.', 'Elif S.', 'Can Y.', 'Zeynep B.', 'Ege T.', 'Selin D.', 'Kaan M.', 'Ada R.', 'Barış C.', 'Naz Ö.', 'Emre G.']
const YORUM_KALIPLARI: Array<{ puan: number, baslik: string, metin: string }> = [
  { puan: 5, baslik: 'Çok memnun kaldım', metin: 'Kumaşı kaliteli, kalıbı tam beklediğim gibi. Tekrar alırım.' },
  { puan: 5, baslik: 'Tam bedenim', metin: 'Bedeni tam oldu, rengi görseldeki gibi geldi.' },
  { puan: 4, baslik: 'Güzel ama biraz bol', metin: 'Genel olarak güzel, kalıbı beklediğimden biraz bol. Bir beden küçüğünü alabilirsiniz.' },
  { puan: 4, baslik: 'Fiyatına göre iyi', metin: 'Fiyatına göre gayet iyi. Dikişleri sağlam görünüyor.' },
  { puan: 3, baslik: 'Idare eder', metin: 'Kumaşı biraz ince geldi ama günlük kullanım için yeterli.' },
  { puan: 2, baslik: 'Beklentimi karşılamadı', metin: 'Rengi fotoğraftakinden biraz farklı geldi, kalıp da dar.' },
  { puan: 5, baslik: 'Günlük favorim', metin: 'Her gün giyebileceğim bir parça. Yıkamada şekil bozmadı.' },
  { puan: 1, baslik: 'Olmamış', metin: 'Bedeni küçük geldi, iade ettim.' }
]
const yorumluUrunler = [1, 164, ...karistir(urunler.map(u => u.id).filter(id => id !== 1 && id !== 164)).slice(0, 22)]
const yorumlar: Yorum[] = []
for (let i = 0; i < 60; i++) {
  const kalip = sec(YORUM_KALIPLARI)
  const ay = tamsayi(1, 12)
  const gun = tamsayi(1, 28)
  yorumlar.push({
    id: i + 1,
    urunId: yorumluUrunler[i % yorumluUrunler.length] as number,
    puan: kalip.puan,
    baslik: kalip.baslik,
    metin: kalip.metin,
    yazar: sec(YAZARLAR),
    tarih: `2026-${String(ay).padStart(2, '0')}-${String(gun).padStart(2, '0')}`
  })
}

// ---------- mağazalar (uydurma adres ve telefon) ----------
const magazalar: Magaza[] = [
  { id: 1, ad: 'Örnek Çarşı Mağazası', sehir: 'İstanbul', ilce: 'Kadıköy', adres: 'Deneme Mah. Örnek Cad. No:1', telefon: '0 (212) 555 01 01', saatler: '10:00 - 22:00' },
  { id: 2, ad: 'Deneme AVM Mağazası', sehir: 'İstanbul', ilce: 'Beşiktaş', adres: 'Test Mah. Yapay Sok. No:2', telefon: '0 (212) 555 01 02', saatler: '10:00 - 22:00' },
  { id: 3, ad: 'Kurgu Meydan Mağazası', sehir: 'Ankara', ilce: 'Çankaya', adres: 'Hayali Mah. Kurgu Cad. No:3', telefon: '0 (312) 555 01 03', saatler: '10:00 - 21:30' },
  { id: 4, ad: 'Örnek Park Mağazası', sehir: 'İzmir', ilce: 'Konak', adres: 'Sahte Mah. Park Sok. No:4', telefon: '0 (232) 555 01 04', saatler: '10:00 - 22:00' },
  { id: 5, ad: 'Deneme Çarşı Mağazası', sehir: 'Bursa', ilce: 'Nilüfer', adres: 'Taslak Mah. Deneme Cad. No:5', telefon: '0 (224) 555 01 05', saatler: '10:00 - 21:00' },
  { id: 6, ad: 'Kurgu AVM Mağazası', sehir: 'Antalya', ilce: 'Muratpaşa', adres: 'Yapay Mah. Kurgu Sok. No:6', telefon: '0 (242) 555 01 06', saatler: '10:00 - 22:00' },
  { id: 7, ad: 'Örnek Meydan Mağazası', sehir: 'Adana', ilce: 'Seyhan', adres: 'Hayali Mah. Örnek Cad. No:7', telefon: '0 (322) 555 01 07', saatler: '10:00 - 21:30' },
  { id: 8, ad: 'Deneme Park Mağazası', sehir: 'Konya', ilce: 'Selçuklu', adres: 'Test Mah. Sahte Cad. No:8', telefon: '0 (332) 555 01 08', saatler: '10:00 - 21:00' }
]

// ---------- yaz ----------
const klasor = fileURLToPath(new URL('../data/', import.meta.url))
mkdirSync(klasor, { recursive: true })
function yaz(ad: string, veri: unknown) {
  writeFileSync(klasor + ad, JSON.stringify(veri, null, 2) + '\n', 'utf8')
}
yaz('urunler.json', urunler)
yaz('kategoriler.json', kategoriler)
yaz('markalar.json', markalar)
yaz('kampanyalar.json', kampanyalar)
yaz('yorumlar.json', yorumlar)
yaz('magazalar.json', magazalar)

console.log(
  `urunler: ${urunler.length}, kategoriler: ${kategoriler.length}, markalar: ${markalar.length}, ` +
  `kampanyalar: ${kampanyalar.length}, yorumlar: ${yorumlar.length}, magazalar: ${magazalar.length}`
)
