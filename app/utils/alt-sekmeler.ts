import type { Urun } from '~/types/urun'

export interface AltSekme {
  ad: string
  slug: string
  // Verilirse sekme ürünün kategorisine göre süzer
  kategoriler?: string[]
  // Verilirse sekme sadece indirimli ürünleri gösterir
  indirimli?: boolean
}

const t = (ad: string, slug: string, ekstra: Partial<AltSekme> = {}): AltSekme => ({
  ad,
  slug,
  ...ekstra
})

const UST_GIYIM = ['tisort', 'sweatshirt', 'triko', 'gomlek', 'ceket', 'mont', 'twin-sets']
const ALT_GIYIM = ['jean', 'pantolon', 'sort']

const KADIN_UST = [
  'tisort',
  'top-ve-body',
  'sweatshirt',
  'kazak-hirka',
  'gomlek-bluz',
  'ceket',
  'mont',
  'suni-kurk',
  'elbise-ve-tulum'
]
const KADIN_ALT = ['jean', 'pantolon', 'capris-ve-sort', 'etek']

// Anahtar: "cinsiyet/sayfa". Burada olmayan sayfada sekme şeridi çıkmaz.
export const ALT_SEKMELER: Record<string, AltSekme[]> = {
  // ---------------- ERKEK ----------------
  'erkek/yeni': [
    t('ÇİZGİ SEÇKİSİ', 'cizgi-seckisi'),
    t('T-SHİRT VE POLO YAKA T-SHİRT', 'tisort', { kategoriler: ['tisort'] }),
    t('PANTOLON VE JEAN', 'pantolon-ve-jean', { kategoriler: ['pantolon', 'jean'] }),
    t('SWEATSHİRT - KAZAK', 'sweatshirt-kazak', { kategoriler: ['sweatshirt', 'triko'] }),
    t('CEKET', 'ceket', { kategoriler: ['ceket', 'mont'] }),
    t('GÖMLEK', 'gomlek', { kategoriler: ['gomlek'] }),
    t('AYAKKABI', 'ayakkabi', { kategoriler: ['ayakkabi'] }),
    t('AKSESUAR', 'aksesuar', { kategoriler: ['aksesuar'] })
  ],

  'erkek/ozel-fiyatlar': [
    t('TOP', 'top', { kategoriler: UST_GIYIM }),
    t('ALT GİYİM', 'alt-giyim', { kategoriler: ALT_GIYIM }),
    t('AYAKKABI', 'ayakkabi', { kategoriler: ['ayakkabi'] })
  ],

  'erkek/hepsi': [
    t('T-SHİRT VE POLO YAKA T-SHİRT', 'tisort', { kategoriler: ['tisort'] }),
    t('PANTOLON', 'pantolon', { kategoriler: ['pantolon'] }),
    t('JEAN', 'jean', { kategoriler: ['jean'] }),
    t('SWEATSHİRT', 'sweatshirt', { kategoriler: ['sweatshirt'] }),
    t('KAZAK', 'kazak', { kategoriler: ['triko'] }),
    t('CEKET', 'ceket', { kategoriler: ['ceket', 'mont'] }),
    t('GÖMLEK', 'gomlek', { kategoriler: ['gomlek'] }),
    t('AYAKKABI', 'ayakkabi', { kategoriler: ['ayakkabi'] }),
    t('AKSESUAR', 'aksesuar', { kategoriler: ['aksesuar'] })
  ],

  'erkek/ceket': [
    t('ŞİŞME MONT', 'sisme-mont'),
    t('SUNİ DERİ', 'suni-deri'),
    t('CLASPS', 'clasps'),
    t('DENİM', 'denim')
  ],

  'erkek/jean': [
    t('STANDART VE UZUN BOY', 'standart-uzun-boy'),
    t('BAGGY', 'baggy'),
    t('SÜPER BAGGY', 'super-baggy'),
    t('PALAZZO', 'palazzo'),
    t('STRAİGHT FİT', 'straight-fit'),
    t('BARREL', 'barrel')
  ],

  'erkek/pantolon': [
    t('STANDART VE UZUN BOY', 'standart-uzun-boy'),
    t('BAGGY', 'baggy'),
    t('SWEATPANTS', 'sweatpants'),
    t('TAİLORİNG', 'tailoring'),
    t('JOGGER', 'jogger'),
    t('JEAN', 'jean-pantolon', { kategoriler: ['jean'] }),
    t('KOMBİN FIRSATI %', 'kombin-firsati')
  ],

  'erkek/triko': [t('KAZAK', 'kazak'), t('HIRKA', 'hirka'), t('BASKILI', 'baskili')],

  'erkek/sweatshirt': [
    t('FERMUARLI', 'fermuarli'),
    t('KAPÜŞONLU', 'kapusonlu'),
    t('BASİC', 'basic'),
    t('BASKILI', 'baskili'),
    t('KOMBİN FIRSATI %', 'kombin-firsati')
  ],

  'erkek/tisort': [
    t('UZUN KOLLU', 'uzun-kollu'),
    t('BASİC', 'basic'),
    t('KISA KOLLU', 'kisa-kollu'),
    t('PRİNTED', 'printed'),
    t('KOLSUZ', 'kolsuz'),
    t('DÜĞMELİ YAKA', 'dugmeli-yaka'),
    t('ÖZEL SEÇKİ', 'ozel-secki'),
    t('POLO YAKA T-SHİRT', 'polo-yaka-t-shirt'),
    t('KOMBİN FIRSATI %', 'kombin-firsati')
  ],

  'erkek/twin-sets': [
    t('ÜST GİYİM', 'ust-giyim'),
    t('ALT GİYİM', 'alt-giyim'),
    t('KOMBİN FIRSATI', 'kombin-firsati')
  ],

  'erkek/sort': [
    t('BAGGY', 'baggy'),
    t('JOGGİNG', 'jogging'),
    t('SKATER', 'skater'),
    t('JEAN ŞORT', 'jean-sort'),
    t('KOMBİN FIRSATI %', 'kombin-firsati')
  ],

  'erkek/ayakkabi': [
    t('SPOR AYAKKABİ', 'spor-ayakkabi'),
    t('BOT', 'bot'),
    t('MOKASEN', 'mokasen'),
    t('KLASİK AYAKKABI', 'klasik-ayakkabi'),
    t('SKATE', 'skate'),
    t('SANDALET', 'sandalet'),
    t('ÖZEL FİYATLAR', 'ozel-fiyatlar', { indirimli: true })
  ],

  'erkek/aksesuar': [
    t('ATKILAR VE BERE', 'atkilar-ve-bere'),
    t('BİJUTERİ', 'bijuteri'),
    t('ŞAPKA VE BERE', 'sapka-ve-bere'),
    t('ÇANTA VE SIRT ÇANTASI', 'canta-ve-sirt-cantasi'),
    t('KEMER', 'kemer'),
    t('GÖZLÜKLER', 'gozlukler'),
    t('İÇ GİYİM', 'ic-giyim'),
    t('ÇORAP', 'corap'),
    t('FULAR VE KRAVAT', 'fular-ve-kravat')
  ],

  'erkek/ozel-secki': [
    t('ÇİZGİ SEÇKİSİ', 'cizgi-seckisi'),
    t('GECE SÜRÜŞÜ', 'gece-surusu'),
    t('EDİTÖRÜN SEÇİMİ', 'editorun-secimi'),
    t('SOKAK SEÇKİSİ', 'sokak-seckisi'),
    t('KAYKAY SEÇKİSİ', 'kaykay-seckisi')
  ],

  'erkek/cok-satanlar': [
    t('T-SHİRT VE POLO YAKA T-SHİRT', 'tisort', { kategoriler: ['tisort'] }),
    t('PANTOLON VE JEAN', 'pantolon-ve-jean', { kategoriler: ['pantolon', 'jean'] }),
    t('SWEATSHİRT - KAZAK', 'sweatshirt-kazak', { kategoriler: ['sweatshirt', 'triko'] }),
    t('CEKET', 'ceket', { kategoriler: ['ceket', 'mont'] }),
    t('AYAKKABI', 'ayakkabi', { kategoriler: ['ayakkabi'] }),
    t('AKSESUAR', 'aksesuar', { kategoriler: ['aksesuar'] })
  ],

  'erkek/editorun-secimi': [
    t('SEÇKİ 1', 'secki-1'),
    t('SEÇKİ 2', 'secki-2'),
    t('SEÇKİ 3', 'secki-3'),
    t('SEÇKİ 4', 'secki-4')
  ],

  // ---------------- KADIN ----------------
  'kadin/yeni': [
    t('GECE SEÇKİSİ', 'gece-seckisi'),
    t('RETRO SEÇKİ', 'retro-secki'),
    t('AKTİF GİYİM', 'aktif-giyim'),
    t('CEKETLER VE KABANLAR', 'ceketler-ve-kabanlar', { kategoriler: ['ceket', 'mont', 'suni-kurk'] }),
    t('KOT PANTOLON VE PANTOLON', 'kot-pantolon-ve-pantolon', { kategoriler: ['jean', 'pantolon'] }),
    t('KAZAKLAR VE SWEATSHİRTLER', 'kazaklar-ve-sweatshirtler', { kategoriler: ['kazak-hirka', 'sweatshirt'] }),
    t('TİŞÖRTLER VE ÜSTLER', 'tisortler-ve-ustler', { kategoriler: ['tisort', 'top-ve-body', 'gomlek-bluz'] }),
    t('ELBİSE VE TULUM', 'elbise-ve-tulum', { kategoriler: ['elbise-ve-tulum'] }),
    t('AYAKKABI', 'ayakkabi', { kategoriler: ['ayakkabi'] }),
    t('ÇANTA - AKSESUAR', 'canta-aksesuar', { kategoriler: ['canta-ve-cuzdan', 'aksesuar'] })
  ],

  'kadin/gece-seckisi': [t('LOOKBOOK', 'lookbook'), t('CAMPAIGN', 'campaign')],

  'kadin/ozel-fiyatlar': [
    t('TOP', 'top', { kategoriler: KADIN_UST }),
    t('ALT GİYİM', 'alt-giyim', { kategoriler: KADIN_ALT }),
    t('AYAKKABI', 'ayakkabi', { kategoriler: ['ayakkabi'] })
  ],

  'kadin/ceket': [
    t('SUNİ DERİ', 'suni-deri'),
    t('ŞİŞME MONT', 'sisme-mont'),
    t('SUNİ KÜRKLÜ', 'suni-kurklu'),
    t('CEKET', 'ceket'),
    t('TRENÇKOT', 'trenckot'),
    t('KABAN', 'kaban'),
    t('BLAZER', 'blazer'),
    t('DENİM', 'denim')
  ],

  'kadin/mont': [t('TRENÇKOT', 'trenckot'), t('KABAN', 'kaban')],

  'kadin/pantolon': [
    t('KISA VE UZUN BOY', 'kisa-uzun-boy'),
    t('JOGGERS', 'joggers'),
    t('ÖZEL DİKİM', 'ozel-dikim'),
    t('KETEN ETKİSİ', 'keten-etkisi'),
    t('ŞALVAR | BARREL', 'salvar-barrel'),
    t('KAPRİ', 'kapri'),
    t('JEAN', 'jean-pantolon', { kategoriler: ['jean'] }),
    t('KOMBİN FIRSATI %', 'kombin-firsati')
  ],

  'kadin/jean': [
    t('BOOTCUT | PALAZZO', 'bootcut-palazzo'),
    t('WİDE LEG', 'wide-leg'),
    t('BAGGY', 'baggy'),
    t('BARREL | BALLOON', 'barrel-balloon'),
    t('STRAİGHT', 'straight'),
    t('SKİNNY', 'skinny'),
    t('LOW WAİST', 'low-waist'),
    t('MİD WAİST', 'mid-waist'),
    t('YÜKSEK BEL', 'yuksek-bel'),
    t('KISA VE UZUN BOY', 'kisa-uzun-boy')
  ],

  'kadin/kazak-hirka': [
    t('KAZAK', 'kazak'),
    t('HIRKA', 'hirka'),
    t('BOĞAZLI YAKA', 'bogazli-yaka'),
    t('ÇİZGİLİ', 'cizgili'),
    t('YÜN', 'yun')
  ],

  'kadin/sweatshirt': [
    t('KAPÜŞONLU', 'kapusonlu'),
    t('FERMUARLI', 'fermuarli'),
    t('BASKILI', 'baskili'),
    t('ÖZEL SEÇKİ', 'ozel-secki'),
    t('KOMBİN FIRSATI %', 'kombin-firsati')
  ],

  'kadin/tisort': [
    t('UZUN KOLLU', 'uzun-kollu'),
    t('KISA KOLLU', 'kisa-kollu'),
    t('BASİCS', 'basics'),
    t('ÇİZGİLİ', 'cizgili'),
    t('BASKILI', 'baskili'),
    t('MÜZİK & LİSANSLAR', 'muzik-lisanslar'),
    t('KOMBİN FIRSATI %', 'kombin-firsati')
  ],

  'kadin/top-ve-body': [
    t('TOP', 'top'),
    t('BODY', 'body'),
    t('DANTEL', 'dantel'),
    t('ABİYE', 'abiye'),
    t('UZUN KOLLU', 'uzun-kollu'),
    t('KISA KOLLU', 'kisa-kollu'),
    t('KOMBİN FIRSATI %', 'kombin-firsati')
  ],

  'kadin/elbise-ve-tulum': [
    t('MİNİ', 'mini'),
    t('UZUN', 'uzun'),
    t('ABİYE', 'abiye'),
    t('SİYAH ELBİSELER', 'siyah-elbiseler'),
    t('BASKILI', 'baskili')
  ],

  'kadin/capris-ve-sort': [
    t('KAPRİ', 'kapri'),
    t('JEAN ŞORT', 'jean-sort'),
    t('MİNİ ŞORT', 'mini-sort'),
    t('SKORT', 'skort'),
    t('DENİM', 'denim')
  ],

  'kadin/genc-secki': [
    t('PANTOLON VE JEAN', 'pantolon-ve-jean'),
    t('T-SHİRT VE SWEATSHİRT', 'tisort-ve-sweatshirt'),
    t('CEKET', 'ceket'),
    t('TRİKO', 'triko'),
    t('AYAKKABI', 'ayakkabi'),
    t('ACCESSORİES', 'accessories')
  ],

  'kadin/ayakkabi': [
    t('ÇİZME', 'cizme'),
    t('BOT', 'bot'),
    t('BABET', 'babet'),
    t('MOKASEN', 'mokasen'),
    t('SPOR AYAKKABI', 'spor-ayakkabi'),
    t('TOPUKLU AYAKKABI', 'topuklu-ayakkabi'),
    t('DÜZ AYAKKABI', 'duz-ayakkabi'),
    t('SANDALET', 'sandalet')
  ],

  'kadin/canta-ve-cuzdan': [t('ÇANTA', 'canta'), t('CÜZDAN', 'cuzdan')],

  'kadin/aksesuar': [
    t('ÇANTA', 'canta'),
    t('KEMER', 'kemer'),
    t('GÖZLÜK', 'gozluk'),
    t('BİJUTERİ', 'bijuteri'),
    t('ATKİLAR', 'atkilar'),
    t('ŞAPKA VE BERE', 'sapka-ve-bere'),
    t('ÇORAPLAR', 'coraplar'),
    t('SAÇ AKSESUARI', 'sac-aksesuari'),
    t('TELEFON AKSESUARLARI', 'telefon-aksesuarlari'),
    t('KOLYE', 'kolye'),
    t('KÜPE', 'kupe'),
    t('BİLEZİKLER VE SAATLER', 'bilezikler-ve-saatler'),
    t('CÜZDAN', 'cuzdan'),
    t('EAU DE TOİLETTE', 'eau-de-toilette')
  ],

  'kadin/cok-satanlar': [
    t('PANTOLON VE JEAN', 'pantolon-ve-jean', { kategoriler: ['pantolon', 'jean'] }),
    t('CEKET VE BLAZER', 'ceket-ve-blazer', { kategoriler: ['ceket', 'mont', 'suni-kurk'] }),
    t('ELBİSE VE TULUM', 'elbise-ve-tulum', { kategoriler: ['elbise-ve-tulum'] }),
    t('SWEATSHİRT - KAZAK', 'sweatshirt-kazak', { kategoriler: ['sweatshirt', 'kazak-hirka'] }),
    t('TİŞÖRT', 'tisort', { kategoriler: ['tisort', 'top-ve-body'] }),
    t('ETEK - ŞORT', 'etek-sort', { kategoriler: ['etek', 'capris-ve-sort'] }),
    t('AYAKKABILAR', 'ayakkabilar', { kategoriler: ['ayakkabi'] }),
    t('ÇANTA - AKSESUAR', 'canta-aksesuar', { kategoriler: ['canta-ve-cuzdan', 'aksesuar'] })
  ],

  'kadin/aktif-giyim': [t('THE COLLECTION', 'the-collection')],

  'kadin/retro-secki': [t('KOLEKSİYON', 'koleksiyon'), t('RETRO VİDEO', 'retro-video')],

  'kadin/ozel-secki': [
    t('RETRO SEÇKİ', 'retro-secki'),
    t('MUSİC', 'music'),
    t('CARTOONS', 'cartoons'),
    t('ÇİZGİ SEÇKİSİ', 'cizgi-seckisi'),
    t('DESEN SEÇKİSİ', 'desen-seckisi'),
    t('SOKAK SEÇKİSİ', 'sokak-seckisi')
  ]
}

// Bir ürün seçili sekmeye giriyor mu?
export function sekmeUyar(urun: Urun, sekme: AltSekme) {
  if (sekme.kategoriler) return sekme.kategoriler.includes(urun.kategori)
  if (sekme.indirimli) return !!urun.eskiFiyat
  return !!urun.alt?.includes(sekme.slug)
}