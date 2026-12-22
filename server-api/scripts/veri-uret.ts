// Deterministik veri üretimi: `npm run api:veri`. Aynı betik her zaman aynı JSON'u üretir.
// Tüm ad, adres, telefon ve yorum metinleri uydurmadır; gerçek marka ya da kişi yoktur.
import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import type { BakimOgesi, Bilesim, OlcuTablosu } from '../../app/types/urun'
import type { ApiUrunKaydi, Kampanya, Kategori, Magaza, Marka, Yorum } from '../../app/types/katalog'
import { TOHUM_URUNLER } from '../../app/utils/tohum-veri'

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
// ---------- görseller (public/gorseller altındaki telifsiz fotoğraflar; rnd() kullanılmaz) ----------
const gorselYolu = (klasor: string, ad: string) => `/gorseller/${klasor}/${ad}.jpg`

// kategori → cinsiyet → dosyalar. Ayakkabı ve aksesuar ürün adına göre seçilir.
const URUN_DOSYALARI: Record<string, Partial<Record<'kadin' | 'erkek', string[]>>> = {
  tisort: { kadin: ['tisort-kadin-1'], erkek: ['tisort-erkek-1'] },
  sweatshirt: { kadin: ['sweatshirt-kadin-1'], erkek: ['sweatshirt-erkek-1'] },
  gomlek: { erkek: ['gomlek-erkek-1', 'gomlek-erkek-2'] },
  ceket: { kadin: ['ceket-kadin-1', 'ceket-kadin-2'], erkek: ['ceket-erkek-1', 'ceket-erkek-2'] },
  mont: { kadin: ['mont-kadin-1'], erkek: ['mont-erkek-1'] },
  jean: { kadin: ['jean-kadin-1'], erkek: ['jean-erkek-1'] },
  pantolon: { kadin: ['pantolon-kadin-1'], erkek: ['pantolon-erkek-1'] },
  sort: { erkek: ['sort-erkek-1'] }
}

// Ürün adındaki sözcük → dosya; eşleşmeyen ad varsayılana düşer
const AD_DOSYALARI: Record<string, { sozcukler: Record<string, string>, varsayilan: string }> = {
  ayakkabi: {
    sozcukler: { spor: 'ayakkabi-sneaker-1', platform: 'ayakkabi-sneaker-1', bot: 'ayakkabi-bot-1', mokasen: 'ayakkabi-mokasen-1' },
    varsayilan: 'ayakkabi-sneaker-1'
  },
  aksesuar: {
    sozcukler: { 'atkı': 'aksesuar-atki-1', 'şapka': 'aksesuar-sapka-1', 'cüzdan': 'aksesuar-cuzdan-1' },
    varsayilan: 'aksesuar-cuzdan-1'
  }
}

function urunDosyalari(u: ApiUrunKaydi): string[] {
  const adaGore = AD_DOSYALARI[u.kategori]
  if (adaGore) {
    const sozcuk = u.ad.toLocaleLowerCase('tr').split(' ').find(s => s in adaGore.sozcukler)
    return [(sozcuk && adaGore.sozcukler[sozcuk]) || adaGore.varsayilan]
  }
  const grup = URUN_DOSYALARI[u.kategori]
  // O cinsiyetin dosyası yoksa aynı kategorinin öbür cinsiyetine düşülür
  const dosyalar = u.cinsiyet === 'kadin' ? grup?.kadin ?? grup?.erkek : grup?.erkek ?? grup?.kadin
  if (!dosyalar) throw new Error(`Görsel eşlemesi yok: ${u.kategori}`)
  // İki fotoğraflı gruplarda ana görsel id'ye göre değişir
  return dosyalar.length === 2 && u.id % 2 === 1 ? [...dosyalar].reverse() : dosyalar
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
  { slug: 'lumora', ad: 'Lumora', aciklama: 'Günlük giyim için sade ve rahat kesimler.', logo: '/gorseller/hero/yeni-sezon.jpg' },
  { slug: 'kuzey-hatti', ad: 'Kuzey Hattı', aciklama: 'Soğuk günlerin dış giyim koleksiyonu.', logo: '/gorseller/hero/kadin.jpg' },
  { slug: 'ardic-atolye', ad: 'Ardıç Atölye', aciklama: 'Küçük seriler, doğal dokular.', logo: '/gorseller/hero/erkek.jpg' },
  { slug: 'sokak-dili', ad: 'Sokak Dili', aciklama: 'Baskılı ve bol kesimli sokak stili.', logo: '/gorseller/hero/bot.jpg' },
  { slug: 'gece-yarisi', ad: 'Gece Yarısı', aciklama: 'Koyu tonlar, akşam çıkışları için parçalar.', logo: '/gorseller/hero/mont.jpg' },
  { slug: 'tasra-denim', ad: 'Taşra Denim', aciklama: 'Yıkamalı denim ve işçi giyimi.', logo: '/gorseller/banner/ozel-fiyatlar.jpg' },
  { slug: 'nova-basic', ad: 'Nova Basic', aciklama: 'Her gardıroba uyan temel parçalar.', logo: '/gorseller/banner/mmbrs.jpg' },
  { slug: 'yesil-vadi', ad: 'Yeşil Vadi', aciklama: 'Açık hava ve rahat giyim.', logo: '/gorseller/kampanya/denim-haftasi.jpg' }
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
      // Görseller döngüden sonra atanır (alan sırası korunsun diye burada boş durur)
      gorsel: '',
      gorseller: [],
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

// Tohum kayıtları dahil tüm ürünlerin görselleri aynı kuralla atanır
for (const u of urunler) {
  const yollar = urunDosyalari(u).map(ad => gorselYolu('urun', ad))
  u.gorsel = yollar[0] as string
  u.gorseller = yollar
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
// Her kategori kendi ürün fotoğraflarından biriyle gösterilir
const KATEGORI_DOSYALARI: Record<string, string> = {
  tisort: 'tisort-kadin-1',
  sweatshirt: 'sweatshirt-erkek-1',
  gomlek: 'gomlek-erkek-1',
  ceket: 'ceket-kadin-1',
  mont: 'mont-erkek-1',
  jean: 'jean-kadin-1',
  pantolon: 'pantolon-erkek-1',
  sort: 'sort-erkek-1',
  ayakkabi: 'ayakkabi-sneaker-1',
  aksesuar: 'aksesuar-sapka-1'
}
const kategoriler: Kategori[] = KATEGORILER.map(k => ({
  slug: k.slug,
  ad: k.ad,
  cinsiyetler: k.cinsiyetler,
  gorsel: gorselYolu('urun', KATEGORI_DOSYALARI[k.slug] as string),
  urunSayisi: urunler.filter(u => u.kategori === k.slug).length
}))
const markalar: Marka[] = MARKALAR.map(m => ({ ...m, urunSayisi: urunler.filter(u => u.marka === m.slug).length }))

// ---------- kampanyalar ----------
const kampanyalar: Kampanya[] = [
  { id: 1, slug: 'sezon-sonu', baslik: 'Sezon sonu fırsatları', aciklama: 'Seçili ürünlerde indirim.', gorsel: '/gorseller/banner/ozel-fiyatlar.jpg', baslangic: '2026-01-05', bitis: '2026-02-28' },
  { id: 2, slug: 'yeni-sezon-kadin', baslik: 'Yeni sezon kadın', aciklama: 'Yeni gelen kadın parçaları.', gorsel: '/gorseller/kampanya/yeni-sezon-kadin.jpg', baslangic: '2026-03-01', bitis: '2026-05-31', cinsiyet: 'kadin' },
  { id: 3, slug: 'yeni-sezon-erkek', baslik: 'Yeni sezon erkek', aciklama: 'Yeni gelen erkek parçaları.', gorsel: '/gorseller/kampanya/yeni-sezon-erkek.jpg', baslangic: '2026-03-01', bitis: '2026-05-31', cinsiyet: 'erkek' },
  { id: 4, slug: 'denim-haftasi', baslik: 'Denim haftası', aciklama: 'Jean ve denim ceketlerde özel fiyatlar.', gorsel: '/gorseller/kampanya/denim-haftasi.jpg', baslangic: '2026-06-01', bitis: '2026-06-14' }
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
