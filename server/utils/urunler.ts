import { detayUret } from './urun-detay'
const harfBedenler = ['XS', 'S', 'M', 'L', 'XL']
const pantolonBedenleri = ['34', '36', '38', '40', '42']
const ayakkabiBedenleri = ['39', '40', '41', '42', '43', '44']
const kadinAyakkabiBedenleri = ['36', '37', '38', '39', '40', '41']
const tekBeden = ['Tek Beden']

type Cinsiyet = 'kadin' | 'erkek' | 'unisex'

interface Ekstra {
  eskiFiyat?: number
  yeni?: boolean
  etiket?: string
  alt?: string[]
}

// Renk adı → placehold.co için "arkaplan/yazı" renkleri
const renkKodlari: Record<string, string> = {
  Siyah: '222222/ffffff',
  Gri: '9a9a9a/ffffff',
  Haki: '6b705c/ffffff',
  Mavi: '3b6ea8/ffffff',
  'Açık Mavi': '9dbfe0/222222',
  Beyaz: 'f2f2f2/222222',
  Pembe: 'e8a0b4/222222',
  Lacivert: '1f2a44/ffffff',
  Bordo: '6d1f2f/ffffff',
  Ekru: 'e8e0cf/222222',
  Bej: 'cdb89a/222222',
  Sarı: 'e6c84a/222222',
  Kırmızı: 'c0392b/ffffff',
  Kahverengi: '6b4a35/ffffff',
  Mor: '7d5ba6/ffffff',
  Yeşil: '2f6b4f/ffffff'
}

// Bir model, her rengi için ayrı bir ilan üretir
const model = (
  anahtar: string,
  ad: string,
  fiyat: number,
  kategori: string,
  cinsiyet: Cinsiyet,
  renkler: string[],
  bedenler: string[],
  ekstra: Ekstra = {}
) =>
  renkler.map(renk => ({
    model: anahtar,
    ad,
    fiyat,
    kategori,
    cinsiyet,
    renk,
    bedenler,
    ...ekstra
  }))

const taslaklar = [
  // ceket
  ...model('ceket-oversize', 'Oversize Ceket', 1299, 'ceket', 'erkek', ['Siyah', 'Gri', 'Haki'], harfBedenler, { yeni: true }),
  ...model('ceket-clasps', 'Clasps Detaylı Bomber Ceket', 1990, 'ceket', 'erkek', ['Lacivert', 'Yeşil', 'Gri'], harfBedenler, { yeni: true, alt: ['clasps'] }),
  ...model('ceket-suni-deri', 'Suni Deri Bomber Ceket', 2490, 'ceket', 'erkek', ['Siyah', 'Bordo'], harfBedenler, { alt: ['suni-deri'] }),
  ...model('ceket-sisme', 'Kapüşonlu Şişme Ceket', 2790, 'ceket', 'erkek', ['Siyah', 'Bordo'], harfBedenler, { alt: ['sisme-mont', 'cok-satanlar'] }),
  ...model('ceket-denim', 'Denim Trucker Ceket', 1690, 'ceket', 'erkek', ['Mavi', 'Siyah'], harfBedenler, { alt: ['denim'] }),
  ...model('mont-deri', 'Deri Görünümlü Mont', 1899, 'mont', 'erkek', ['Siyah', 'Kahverengi'], harfBedenler),

  // jean
  ...model('jean-baggy', 'Baggy Kot Pantolon', 899, 'jean', 'unisex', ['Mavi', 'Siyah', 'Açık Mavi'], pantolonBedenleri, { alt: ['baggy', 'pantolon', 'cok-satanlar'] }),
  ...model('jean-super-baggy', 'Süper Baggy Fit Jean', 2190, 'jean', 'erkek', ['Mavi', 'Siyah', 'Gri', 'Açık Mavi'], pantolonBedenleri, { etiket: 'REGULAR & TALL', alt: ['super-baggy', 'regular-tall', 'pantolon'] }),
  ...model('jean-straight', 'Straight Fit Geniş Paça Jean', 1390, 'jean', 'erkek', ['Açık Mavi', 'Mavi'], pantolonBedenleri, { eskiFiyat: 1990, alt: ['straight-fit', 'pantolon'] }),
  ...model('jean-skater', 'Skater Jean', 1740, 'jean', 'erkek', ['Mavi', 'Siyah'], pantolonBedenleri, { eskiFiyat: 2490, alt: ['barrel', 'pantolon'] }),

  // pantolon
  ...model('pantolon-cargo', 'Cargo Pantolon', 799, 'pantolon', 'unisex', ['Haki', 'Siyah'], pantolonBedenleri, { alt: ['baggy', 'combo-wins'] }),
  ...model('pantolon-linen', 'Çizgili Linen Pantolon', 1590, 'pantolon', 'erkek', ['Siyah', 'Bej'], pantolonBedenleri, { alt: ['tailoring'] }),
  ...model('pantolon-sweat', 'Baskılı Sweatpants', 899, 'pantolon', 'erkek', ['Gri', 'Siyah'], harfBedenler, { alt: ['sweatpants', 'jogger'] }),
  ...model('pantolon-tailoring', 'Pili Detaylı Tailoring Pantolon', 1490, 'pantolon', 'erkek', ['Gri', 'Bej'], pantolonBedenleri, { yeni: true, alt: ['tailoring', 'regular-tall'] }),

  // triko
  ...model('triko-boxy', 'Bisiklet Yaka Boxy Fit Kazak', 1890, 'triko', 'erkek', ['Gri', 'Lacivert', 'Bordo'], harfBedenler, { yeni: true, alt: ['kazak'] }),
  ...model('triko-hirka', 'Baklava Desenli Hırka', 1590, 'triko', 'erkek', ['Lacivert', 'Bordo'], harfBedenler, { yeni: true, alt: ['hirka'] }),
  ...model('triko-baskili', 'Baskılı Triko Kazak', 1790, 'triko', 'erkek', ['Kahverengi', 'Lacivert'], harfBedenler, { yeni: true, alt: ['kazak', 'baskili'] }),

  // sweatshirt
  ...model('sweatshirt-kapusonlu', 'Oversize Kapüşonlu Sweatshirt', 999, 'sweatshirt', 'unisex', ['Gri', 'Siyah', 'Sarı'], harfBedenler, { alt: ['kapusonlu', 'basic', 'combo-wins', 'cok-satanlar'] }),
  ...model('sweatshirt-fermuarli', 'Fermuarlı Polar Sweatshirt', 1290, 'sweatshirt', 'erkek', ['Sarı', 'Gri'], harfBedenler, { yeni: true, alt: ['fermuarli'] }),
  ...model('sweatshirt-baskili', 'Baskılı Oversize Sweatshirt', 1190, 'sweatshirt', 'erkek', ['Yeşil', 'Gri', 'Lacivert'], harfBedenler, { alt: ['baskili', 'kapusonlu'] }),
  ...model('sweatshirt-zoo', 'Zoo York Yamalı Bisiklet Yaka Sweatshirt', 1810, 'sweatshirt', 'erkek', ['Lacivert'], harfBedenler, { eskiFiyat: 2590, etiket: 'KAMPANYA ONLİNE', alt: ['zoo-york', 'collaborations'] }),

  // tişört
  ...model('tisort-basic', 'Basic Tişört', 349, 'tisort', 'unisex', ['Beyaz', 'Siyah', 'Gri'], harfBedenler, { alt: ['basic', 'kisa-kollu', 'cok-satanlar', 'combo-wins'] }),
  ...model('tisort-raglan', 'Raglan Kollu Tişört', 449, 'tisort', 'erkek', ['Bordo', 'Lacivert'], harfBedenler, { yeni: true, alt: ['uzun-kollu'] }),
  ...model('tisort-printed', 'Baskılı Oversize Tişört', 599, 'tisort', 'erkek', ['Siyah', 'Kahverengi', 'Gri'], harfBedenler, { alt: ['printed', 'kisa-kollu'] }),
  ...model('tisort-kolsuz', 'Kolsuz Atlet Tişört', 349, 'tisort', 'erkek', ['Siyah', 'Beyaz'], harfBedenler, { alt: ['kolsuz'] }),
  ...model('tisort-dugmeli', 'Düğmeli Yaka Uzun Kollu Tişört', 1290, 'tisort', 'erkek', ['Pembe', 'Beyaz'], harfBedenler, { alt: ['dugmeli-yaka', 'uzun-kollu'] }),
  ...model('tisort-polo', 'Polo Yaka Tişört', 899, 'tisort', 'erkek', ['Lacivert', 'Beyaz'], harfBedenler, { alt: ['polo-yaka-t-shirt'] }),
  ...model('tisort-spiderman', 'Uzun Kollu Spider-Man Tişört', 2190, 'tisort', 'erkek', ['Beyaz', 'Siyah'], harfBedenler, { yeni: true, alt: ['spider-man', 'collaborations', 'uzun-kollu', 'printed', 'cok-satanlar'] }),
  ...model('tisort-ghost', 'Ghost Rider Baskılı Oversize Tişört', 2190, 'tisort', 'erkek', ['Siyah'], harfBedenler, { yeni: true, alt: ['ghost-rider', 'collaborations', 'printed', 'kisa-kollu'] }),
  ...model('tisort-aries', 'Aries x Bershka Baskılı Tişört', 2490, 'tisort', 'erkek', ['Beyaz', 'Siyah'], harfBedenler, { alt: ['aries-x-bershka', 'collaborations', 'printed'] }),
  ...model('tisort-diego', 'Diego Flores Baskılı Uzun Kollu Tişört', 2190, 'tisort', 'erkek', ['Ekru'], harfBedenler, { etiket: 'CURATED BY', alt: ['diego-flores', 'curated-by', 'collaborations', 'uzun-kollu', 'printed'] }),
  ...model('tisort-nathan', 'Nathan Walker Grafik Tişört', 2190, 'tisort', 'erkek', ['Siyah', 'Gri'], harfBedenler, { etiket: 'CURATED BY', alt: ['nathan-walker', 'curated-by', 'collaborations', 'printed'] }),

  // twin sets
  ...model('twin-ceket', 'Çizgili Linen Blazer', 2490, 'twin-sets', 'erkek', ['Lacivert'], harfBedenler, { yeni: true, alt: ['ust-giyim'] }),
  ...model('twin-pantolon', 'Çizgili Linen Takım Altı', 1990, 'twin-sets', 'erkek', ['Lacivert'], pantolonBedenleri, { yeni: true, alt: ['alt-giyim', 'combo-wins'] }),

  // şort
  ...model('sort-cargo', 'Cargo Şort', 699, 'sort', 'erkek', ['Haki', 'Siyah', 'Bej'], harfBedenler, { alt: ['baggy', 'combo-wins'] }),
  ...model('sort-jogging', 'Jogging Şort', 599, 'sort', 'erkek', ['Gri', 'Mor'], harfBedenler, { alt: ['jogging'] }),
  ...model('sort-skater', 'Skater Fit Şort', 799, 'sort', 'erkek', ['Siyah', 'Haki'], harfBedenler, { alt: ['skater'] }),
  ...model('sort-jean', 'Jean Şort', 899, 'sort', 'erkek', ['Mavi', 'Siyah'], harfBedenler, { alt: ['jean-sort'] }),

  // gömlek ve eşofman takımı (sekmesiz)
  ...model('gomlek-cepli', 'Uzun Kollu Cepli Gömlek', 2590, 'gomlek', 'erkek', ['Beyaz', 'Mavi'], harfBedenler),
  ...model('esofman', 'Eşofman Takımı', 1499, 'esofman-takimi', 'erkek', ['Gri', 'Siyah'], harfBedenler),

  // ayakkabı
  ...model('sneaker', 'Basic Sneaker', 1999, 'ayakkabi', 'unisex', ['Beyaz', 'Siyah'], ayakkabiBedenleri, { alt: ['spor-ayakkabi', 'skate', 'cok-satanlar'] }),
  ...model('bot-trekking', 'Trekking Bot', 2790, 'ayakkabi', 'erkek', ['Kahverengi', 'Siyah'], ayakkabiBedenleri, { yeni: true, alt: ['bot'] }),
  ...model('mokasen-suet', 'Süet Mokasen', 2290, 'ayakkabi', 'erkek', ['Bej', 'Kahverengi'], ayakkabiBedenleri, { alt: ['mokasen'] }),
  ...model('klasik-deri', 'Deri Klasik Ayakkabı', 2490, 'ayakkabi', 'erkek', ['Siyah'], ayakkabiBedenleri, { eskiFiyat: 3290, alt: ['klasik-ayakkabi'] }),
  ...model('sandalet', 'Terlik Sandalet', 799, 'ayakkabi', 'erkek', ['Siyah', 'Bej'], ayakkabiBedenleri, { alt: ['sandalet'] }),

  // aksesuar
  ...model('kep', 'Nakışlı Kep Şapka', 499, 'aksesuar', 'unisex', ['Lacivert', 'Siyah', 'Bej'], tekBeden, { alt: ['sapka-ve-bere', 'cok-satanlar'] }),
  ...model('bere', 'Triko Bere', 399, 'aksesuar', 'erkek', ['Siyah', 'Gri', 'Kırmızı'], tekBeden, { alt: ['atkilar-ve-bere', 'sapka-ve-bere'] }),
  ...model('kravat', 'Desenli İpek Kravat', 799, 'aksesuar', 'erkek', ['Kahverengi', 'Lacivert'], tekBeden, { alt: ['fular-ve-kravat'] }),
  ...model('gozluk', 'Güneş Gözlüğü', 699, 'aksesuar', 'erkek', ['Siyah'], tekBeden, { alt: ['gozlukler'] }),
  ...model('sirt-cantasi', 'Sırt Çantası', 1299, 'aksesuar', 'erkek', ['Siyah', 'Lacivert'], tekBeden, { alt: ['canta-ve-sirt-cantasi'] }),

    // kadın: ceket, mont
  ...model('ceket-deri-kadin', 'Kısa Deri Görünümlü Ceket', 1990, 'ceket', 'kadin', ['Siyah', 'Kahverengi'], harfBedenler, { yeni: true, alt: ['suni-deri'] }),
  ...model('ceket-sisme-kurk', 'Kürk Kapüşonlu Şişme Ceket', 2590, 'ceket', 'kadin', ['Ekru', 'Siyah', 'Pembe'], harfBedenler, { yeni: true, alt: ['sisme-mont', 'suni-kurklu', 'cok-satanlar'] }),
  ...model('ceket-blazer', 'Oversize Blazer Ceket', 1790, 'ceket', 'kadin', ['Siyah', 'Gri'], harfBedenler, { alt: ['blazer', 'ceket'] }),
  ...model('ceket-denim-kadin', 'Denim Trucker Ceket', 1590, 'ceket', 'kadin', ['Mavi', 'Siyah'], harfBedenler, { alt: ['denim'] }),
  ...model('suni-kurk', 'Suni Kürk Ceket', 2790, 'suni-kurk', 'kadin', ['Kahverengi', 'Siyah'], harfBedenler, { eskiFiyat: 3490, alt: ['suni-kurklu', 'ceket'] }),
  ...model('trenckot', 'Uzun Trençkot', 2299, 'mont', 'kadin', ['Bej', 'Siyah'], harfBedenler, { alt: ['trenckot', 'ceket'] }),
  ...model('trenckot-soft', 'Soft Touch Dik Yaka Trençkot', 3290, 'mont', 'kadin', ['Siyah', 'Gri', 'Bej'], harfBedenler, { yeni: true, alt: ['trenckot', 'ceket', 'cok-satanlar'] }),
  ...model('kaban-yun', 'Yün Karışımlı Kaban', 2990, 'mont', 'kadin', ['Gri', 'Siyah'], harfBedenler, { alt: ['kaban', 'ceket'] }),

  // kadın: pantolon, jean
  ...model('pantolon-pilili', 'Yüksek Bel Pilili Pantolon', 1290, 'pantolon', 'kadin', ['Siyah', 'Gri'], pantolonBedenleri, { yeni: true, alt: ['ozel-dikim', 'petite-tall'] }),
  ...model('pantolon-jogger', 'Jogger Eşofman Altı', 799, 'pantolon', 'kadin', ['Gri', 'Siyah', 'Pembe'], harfBedenler, { alt: ['joggers', 'combo-wins'] }),
  ...model('pantolon-keten', 'Keten Etkili Geniş Pantolon', 1190, 'pantolon', 'kadin', ['Ekru', 'Bej', 'Haki'], pantolonBedenleri, { alt: ['keten-etkisi', 'salvar-barrel'] }),
  ...model('pantolon-barrel', 'Kıvrık Belli Şardonlu Barrel Fit Pantolon', 1890, 'pantolon', 'kadin', ['Siyah', 'Gri', 'Haki'], pantolonBedenleri, { etiket: 'PETITE & TALL', alt: ['petite-tall', 'salvar-barrel', 'joggers', 'cok-satanlar'] }),
  ...model('juicy-esofman', 'Juicy Couture x Bershka Kadife Eşofman Altı', 2290, 'pantolon', 'kadin', ['Pembe', 'Siyah'], harfBedenler, { yeni: true, alt: ['juicy-couture-x-bershka', 'koleksiyon', 'collaborations', 'joggers'] }),
  ...model('active-tayt', 'Bershka Active Termal Tayt', 1190, 'pantolon', 'kadin', ['Bordo', 'Siyah'], harfBedenler, { yeni: true, alt: ['bershka-active', 'the-collection'] }),
  ...model('jean-wideleg', 'Yüksek Bel Wide Leg Jean', 1590, 'jean', 'kadin', ['Mavi', 'Siyah', 'Gri'], pantolonBedenleri, { yeni: true, alt: ['wide-leg', 'yuksek-bel', 'pantolon'] }),
  ...model('jean-baggy-kadin', 'Baggy Jean', 1490, 'jean', 'kadin', ['Mavi', 'Açık Mavi'], pantolonBedenleri, { alt: ['baggy', 'pantolon'] }),
  ...model('jean-barrel-kadin', 'Barrel Balloon Jean', 1690, 'jean', 'kadin', ['Mavi', 'Siyah'], pantolonBedenleri, { alt: ['barrel-balloon', 'pantolon'] }),
  ...model('jean-straight-kadin', 'Straight Jean', 1390, 'jean', 'kadin', ['Açık Mavi', 'Mavi'], pantolonBedenleri, { eskiFiyat: 1890, alt: ['straight', 'pantolon'] }),
  ...model('jean-flare', 'Düşük Bel İşlemeli Flare Fit Jean', 2590, 'jean', 'kadin', ['Mavi', 'Siyah', 'Açık Mavi'], pantolonBedenleri, { etiket: 'PETITE & TALL', alt: ['bootcut-palazzo', 'low-waist', 'petite-tall', 'cok-satanlar', 'pantolon'] }),
  ...model('jean-skinny', 'Skinny Jean', 1190, 'jean', 'kadin', ['Siyah', 'Gri'], pantolonBedenleri, { alt: ['skinny', 'mid-waist', 'pantolon'] }),

  // kadın: kazak, sweatshirt
  ...model('kazak-hirka', 'Kazak Hırka', 1190, 'kazak-hirka', 'kadin', ['Gri', 'Bej', 'Pembe'], harfBedenler, { alt: ['hirka', 'orgu-giyim'] }),
  ...model('kazak-bogazli', 'Boğazlı Yaka Kazak', 1290, 'kazak-hirka', 'kadin', ['Siyah', 'Ekru', 'Bordo'], harfBedenler, { yeni: true, alt: ['kazak', 'bogazli-yaka', 'orgu-giyim'] }),
  ...model('kazak-cizgili', 'Çizgili Triko Kazak', 1190, 'kazak-hirka', 'kadin', ['Lacivert', 'Bordo'], harfBedenler, { alt: ['kazak', 'cizgili', 'orgu-giyim'] }),
  ...model('kazak-yun', 'Yün Karışımlı Kazak', 1790, 'kazak-hirka', 'kadin', ['Gri', 'Bej'], harfBedenler, { alt: ['kazak', 'yun', 'orgu-giyim'] }),
  ...model('sweatshirt-crop', 'Crop Sweatshirt', 599, 'sweatshirt', 'kadin', ['Gri', 'Pembe'], harfBedenler, { alt: ['baskili'] }),
  ...model('sweatshirt-kapusonlu-kadin', 'Kapüşonlu Sweatshirt', 999, 'sweatshirt', 'kadin', ['Beyaz', 'Gri', 'Siyah'], harfBedenler, { yeni: true, alt: ['kapusonlu'] }),
  ...model('sweatshirt-fermuarli-kadin', 'Fermuarlı Kapüşonlu Sweatshirt', 1190, 'sweatshirt', 'kadin', ['Pembe', 'Gri'], harfBedenler, { alt: ['fermuarli', 'kapusonlu'] }),
  ...model('sweatshirt-juicy', 'Juicy Couture x Bershka Kadife Sweatshirt', 2490, 'sweatshirt', 'kadin', ['Pembe', 'Siyah'], harfBedenler, { yeni: true, alt: ['juicy-couture-x-bershka', 'koleksiyon', 'collaborations', 'fermuarli'] }),
  ...model('sweatshirt-olivia', 'Olivia Rodrigo Baskılı Sweatshirt', 1490, 'sweatshirt', 'kadin', ['Pembe', 'Ekru'], harfBedenler, { yeni: true, alt: ['olivia-rodrigo', 'music', 'collaborations', 'baskili'] }),

  // kadın: tişört, top, gömlek
  ...model('tisort-basics-kadin', 'Basic Crop Tişört', 349, 'tisort', 'kadin', ['Beyaz', 'Siyah', 'Pembe'], harfBedenler, { alt: ['basics', 'kisa-kollu'] }),
  ...model('tisort-cizgili-kadin', 'Çizgili Uzun Kollu Tişört', 599, 'tisort', 'kadin', ['Lacivert', 'Kırmızı'], harfBedenler, { alt: ['cizgili', 'uzun-kollu'] }),
  ...model('tisort-baskili-kadin', 'Baskılı Oversize Tişört', 699, 'tisort', 'kadin', ['Gri', 'Beyaz'], harfBedenler, { alt: ['baskili', 'kisa-kollu'] }),
  ...model('tisort-muzik', 'Müzik Lisanslı Baskılı Tişört', 899, 'tisort', 'kadin', ['Siyah', 'Gri'], harfBedenler, { yeni: true, alt: ['muzik-lisanslar', 'baskili', 'kisa-kollu', 'music', 'collaborations'] }),
  ...model('tisort-snoopy', 'Snoopy Baskılı Tişört', 899, 'tisort', 'kadin', ['Mavi', 'Beyaz'], harfBedenler, { alt: ['cartoons', 'collaborations', 'baskili', 'kisa-kollu'] }),
  ...model('tisort-spiderman-kadin', 'Spider-Man Baskılı Tişört', 1190, 'tisort', 'kadin', ['Siyah'], harfBedenler, { alt: ['spider-man', 'collaborations', 'baskili'] }),
  ...model('tisort-edhardy', 'Ed Hardy x Bershka Baskılı Tişört', 1490, 'tisort', 'kadin', ['Siyah', 'Beyaz'], harfBedenler, { yeni: true, alt: ['ed-hardy-x-bershka', 'collaborations', 'baskili'] }),
  ...model('tisort-aries-kadin', 'Aries x Bershka Tişört', 1690, 'tisort', 'kadin', ['Beyaz'], harfBedenler, { alt: ['aries-x-bershka', 'collaborations'] }),
  ...model('tisort-rib', 'Rib Askılı Tişört', 490, 'tisort', 'kadin', ['Beyaz', 'Siyah'], harfBedenler, { yeni: true, alt: ['combo-wins', 'basics'] }),
  ...model('tisort-bisiklet', 'Uzun Kollu Bisiklet Yaka Tişört', 690, 'tisort', 'kadin', ['Mavi', 'Beyaz'], harfBedenler, { yeni: true, alt: ['combo-wins', 'uzun-kollu', 'basics'] }),
  ...model('top-payetli', 'Payetli Askılı Top', 990, 'top-ve-body', 'kadin', ['Siyah', 'Gri'], harfBedenler, { yeni: true, alt: ['top', 'abiye', 'party-series', 'lookbook'] }),
  ...model('top-korse', 'Korse Top', 899, 'top-ve-body', 'kadin', ['Pembe', 'Beyaz'], harfBedenler, { yeni: true, alt: ['top', 'dantel', 'abiye'] }),
  ...model('top-halter', 'Metalik Halter Yaka Top', 1190, 'top-ve-body', 'kadin', ['Gri', 'Siyah'], harfBedenler, { yeni: true, alt: ['top', 'abiye', 'party-series', 'campaign'] }),
  ...model('crop-top', 'Crop Top', 349, 'top-ve-body', 'kadin', ['Beyaz', 'Siyah', 'Pembe', 'Mor'], harfBedenler, { alt: ['top', 'kisa-kollu'] }),
  ...model('body-uzun', 'Uzun Kollu Body', 790, 'top-ve-body', 'kadin', ['Siyah', 'Beyaz'], harfBedenler, { alt: ['body', 'uzun-kollu'] }),
  ...model('active-ust', 'Bershka Active Termal Üst', 1290, 'top-ve-body', 'kadin', ['Bordo', 'Siyah'], harfBedenler, { yeni: true, alt: ['bershka-active', 'the-collection', 'body', 'uzun-kollu'] }),
  ...model('gomlek-poplin', 'Poplin Gömlek', 1190, 'gomlek-bluz', 'kadin', ['Beyaz', 'Mavi'], harfBedenler),
  ...model('bluz-saten', 'Saten Bluz', 990, 'gomlek-bluz', 'kadin', ['Siyah', 'Bordo'], harfBedenler),

  // kadın: elbise, etek, şort
  ...model('elbise-saten', 'Saten Elbise', 1790, 'elbise-ve-tulum', 'kadin', ['Siyah', 'Bordo'], harfBedenler, { yeni: true, alt: ['mini', 'abiye', 'siyah-elbiseler'] }),
  ...model('elbise-payetli', 'Payetli Uzun Elbise', 2290, 'elbise-ve-tulum', 'kadin', ['Gri', 'Siyah'], harfBedenler, { yeni: true, alt: ['uzun', 'abiye', 'siyah-elbiseler', 'party-series'] }),
  ...model('elbise-tuy', 'Tüy Detaylı Tişört Elbise', 1590, 'elbise-ve-tulum', 'kadin', ['Beyaz'], harfBedenler, { yeni: true, alt: ['mini', 'abiye'] }),
  ...model('elbise-baskili', 'Baskılı Mini Elbise', 1190, 'elbise-ve-tulum', 'kadin', ['Pembe', 'Mavi'], harfBedenler, { alt: ['mini', 'baskili'] }),
  ...model('etek-mini', 'Mini Etek', 699, 'etek', 'kadin', ['Siyah', 'Mavi'], harfBedenler),
  ...model('kapri', 'Kapri Pantolon', 799, 'capris-ve-sort', 'kadin', ['Siyah', 'Haki'], harfBedenler, { alt: ['kapri', 'pantolon'] }),
  ...model('sort-jean-kadin', 'Jean Şort', 899, 'capris-ve-sort', 'kadin', ['Mavi', 'Siyah'], harfBedenler, { alt: ['jean-sort', 'denim'] }),
  ...model('sort-mini', 'Mini Şort', 599, 'capris-ve-sort', 'kadin', ['Pembe', 'Siyah'], harfBedenler, { yeni: true, alt: ['mini-sort'] }),
  ...model('sort-deri-kadin', 'Deri Görünümlü Mini Şort', 899, 'capris-ve-sort', 'kadin', ['Siyah'], harfBedenler, { alt: ['mini-sort'] }),
  ...model('skort', 'Skort', 799, 'capris-ve-sort', 'kadin', ['Siyah', 'Gri'], harfBedenler, { alt: ['skort'] }),

  // kadın: ayakkabı
  ...model('ayakkabi-topuklu', 'Topuklu Ayakkabı', 1990, 'ayakkabi', 'kadin', ['Siyah', 'Kırmızı'], kadinAyakkabiBedenleri, { eskiFiyat: 2690, alt: ['topuklu-ayakkabi'] }),
  ...model('ayakkabi-cizme', 'Bağcıklı Çizme', 3490, 'ayakkabi', 'kadin', ['Siyah', 'Kahverengi'], kadinAyakkabiBedenleri, { yeni: true, alt: ['cizme'] }),
  ...model('ayakkabi-bot', 'Platform Bot', 2790, 'ayakkabi', 'kadin', ['Siyah', 'Bej'], kadinAyakkabiBedenleri, { alt: ['bot'] }),
  ...model('ayakkabi-babet', 'Babet', 1490, 'ayakkabi', 'kadin', ['Siyah', 'Pembe'], kadinAyakkabiBedenleri, { alt: ['babet'] }),
  ...model('ayakkabi-mokasen-kadin', 'Mokasen', 1790, 'ayakkabi', 'kadin', ['Siyah', 'Bordo'], kadinAyakkabiBedenleri, { alt: ['mokasen'] }),
  ...model('ayakkabi-spor', 'Spor Ayakkabı', 2290, 'ayakkabi', 'kadin', ['Beyaz', 'Gri'], kadinAyakkabiBedenleri, { alt: ['spor-ayakkabi', 'cok-satanlar'] }),
  ...model('ayakkabi-duz', 'Düz Ayakkabı', 1290, 'ayakkabi', 'kadin', ['Siyah'], kadinAyakkabiBedenleri, { alt: ['duz-ayakkabi'] }),
  ...model('ayakkabi-sandalet', 'Sandalet', 999, 'ayakkabi', 'kadin', ['Bej', 'Siyah'], kadinAyakkabiBedenleri, { alt: ['sandalet'] }),

  // kadın: çanta ve aksesuar
  ...model('canta-omuz', 'Omuz Çantası', 899, 'canta-ve-cuzdan', 'kadin', ['Siyah', 'Kahverengi', 'Bej'], tekBeden, { alt: ['canta', 'aksesuar'] }),
  ...model('canta-juicy', 'Juicy Couture x Bershka Dokulu Boston Çanta', 2890, 'canta-ve-cuzdan', 'kadin', ['Pembe', 'Siyah'], tekBeden, { yeni: true, alt: ['canta', 'aksesuar', 'juicy-couture-x-bershka', 'koleksiyon', 'collaborations', 'cok-satanlar'] }),
  ...model('canta-bowling', 'Fermuarlı Bowling Çanta', 1810, 'canta-ve-cuzdan', 'kadin', ['Kahverengi', 'Siyah'], tekBeden, { eskiFiyat: 2590, etiket: 'KAMPANYA ONLİNE', alt: ['canta', 'aksesuar'] }),
  ...model('canta-tokali', 'Tokalı Kol Çantası', 1180, 'canta-ve-cuzdan', 'kadin', ['Siyah', 'Kahverengi'], tekBeden, { eskiFiyat: 1690, etiket: 'KAMPANYA ONLİNE', alt: ['canta', 'aksesuar'] }),
  ...model('cuzdan-bileklik', 'Ayarlanabilir Cüzdan Bileklik', 1390, 'canta-ve-cuzdan', 'kadin', ['Açık Mavi'], tekBeden, { yeni: true, etiket: 'BERSHKA SERIES', alt: ['cuzdan', 'aksesuar'] }),
  ...model('eldiven-deri', 'Uzun Suni Deri Eldiven', 1390, 'aksesuar', 'kadin', ['Kahverengi', 'Siyah'], tekBeden, { yeni: true, alt: ['atkilar', 'atkilar-ve-bere'] }),
  ...model('eldiven-orgu', 'Saç Örgülü Kazak Eldiven', 950, 'aksesuar', 'kadin', ['Gri', 'Ekru'], tekBeden, { yeni: true, alt: ['atkilar', 'atkilar-ve-bere'] }),
  ...model('bere-kadin', 'Triko Bere', 399, 'aksesuar', 'kadin', ['Siyah', 'Gri', 'Pembe'], tekBeden, { alt: ['sapka-ve-bere', 'atkilar-ve-bere'] }),
  ...model('toka-seti', 'Kadife Toka Seti', 299, 'aksesuar', 'kadin', ['Siyah', 'Bordo'], tekBeden, { alt: ['sac-aksesuari'] }),
  ...model('corap-seti', 'Çorap Seti', 249, 'aksesuar', 'kadin', ['Beyaz', 'Siyah'], tekBeden, { alt: ['coraplar'] }),
  ...model('kupe-seti', 'Küpe Seti', 349, 'aksesuar', 'kadin', ['Gri'], tekBeden, { alt: ['kupe', 'bijuteri'] }),
  ...model('gozluk-kadin', 'Güneş Gözlüğü', 699, 'aksesuar', 'kadin', ['Siyah', 'Kahverengi'], tekBeden, { alt: ['gozluk'] }),
  ...model('kemer-kadin', 'Deri Görünümlü Kemer', 599, 'aksesuar', 'kadin', ['Siyah', 'Kahverengi'], tekBeden, { alt: ['kemer'] }),
  ...model('telefon-kilif', 'Telefon Kılıfı', 399, 'aksesuar', 'kadin', ['Siyah', 'Pembe'], tekBeden, { alt: ['telefon-aksesuarlari'] })
]


const ilanlar = taslaklar.map((t, i) => {
  const id = i + 1
  const renkKodu = renkKodlari[t.renk] ?? 'e5e5e5/222222'

  return {
    id,
    ...t,
    gorsel: `https://placehold.co/400x600/${renkKodu}?text=${t.kategori}`,
    gorseller: [1, 2, 3, 4, 5].map(n => `https://placehold.co/600x900/${renkKodu}?text=${t.kategori}+${n}`),
    ...detayUret(t, id)
  }
})

export const urunListesi = ilanlar.map(u => {
  const kardesler = ilanlar.filter(k => k.model === u.model)
  return {
    ...u,
    renkSayisi: kardesler.length,
    kardesler: kardesler.map(k => ({ id: k.id, renk: k.renk, gorsel: k.gorsel }))
  }
})