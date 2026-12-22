import cors from 'cors'
import express from 'express'
import type { ErrorRequestHandler, Express, Request } from 'express'
import type { ApiUrun, Magaza } from '../../app/types/katalog'
import { ApiHatasi, bulunamadi, gecersiz, hataGovdesi } from './hata'
import {
  fiyatParam, listeParam, mantikParam, metinParam, normallestir,
  sayfala, sayfalamaParam, secenekParam
} from './sorgu'
import { katalogYukle } from './veri'
import type { Katalog } from './veri'

const CINSIYETLER = ['kadin', 'erkek', 'unisex'] as const
const URUN_SIRALAMA = ['yeni', 'fiyat-artan', 'fiyat-azalan', 'ad'] as const
const YORUM_SIRALAMA = ['en-yeni', 'puan'] as const

// Kadın sayfası unisex ürünleri de gösterir (app/utils/menu.ts cinsiyeteUygun ile aynı kural).
function cinsiyeteUygun(urun: ApiUrun, cinsiyet: string) {
  return urun.cinsiyet === cinsiyet || urun.cinsiyet === 'unisex'
}

function idParam(istek: Request): number {
  const ham = istek.params.id
  if (typeof ham !== 'string' || !/^\d{1,9}$/.test(ham) || Number(ham) < 1) {
    throw gecersiz('"id" pozitif bir tam sayı olmalı.')
  }
  return Number(ham)
}

function slugParam(istek: Request): string {
  const ham = istek.params.slug
  if (typeof ham !== 'string' || !/^[a-z0-9-]{1,60}$/.test(ham)) throw gecersiz('"slug" geçersiz.')
  return ham
}

function urunBul(katalog: Katalog, id: number): ApiUrun {
  const urun = katalog.urunler.find(u => u.id === id)
  if (!urun) throw bulunamadi(`${id} numaralı ürün bulunamadı.`)
  return urun
}

function urunSirala(urunler: ApiUrun[], siralama: (typeof URUN_SIRALAMA)[number] | undefined) {
  const kopya = [...urunler]
  if (siralama === 'yeni') kopya.sort((a, b) => b.id - a.id)
  else if (siralama === 'fiyat-artan') kopya.sort((a, b) => a.fiyat - b.fiyat || a.id - b.id)
  else if (siralama === 'fiyat-azalan') kopya.sort((a, b) => b.fiyat - a.fiyat || a.id - b.id)
  else if (siralama === 'ad') kopya.sort((a, b) => a.ad.localeCompare(b.ad, 'tr') || a.id - b.id)
  return kopya
}

// Yazılan her kelime, ürün adındaki, kategorisindeki, renginden ya da markasındaki bir kelimenin başıyla eşleşmeli.
function aramaEslesir(urun: ApiUrun, markaAdi: string, aranan: string) {
  const kelimeler = normallestir(`${urun.ad} ${urun.kategori} ${urun.renk} ${markaAdi}`).split(/[\s-]+/)
  const parcalar = normallestir(aranan).split(/\s+/).filter(Boolean)
  return parcalar.length > 0 && parcalar.every(p => kelimeler.some(k => k.startsWith(p)))
}

export function createApp(katalog: Katalog = katalogYukle()): Express {
  const app = express()
  app.disable('x-powered-by')
  // Yalnızca yerel kaynaklar, her porttan (3000 doluysa Nuxt başka porta geçer)
  app.use(cors({ origin: /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/, methods: ['GET'] }))

  const api = express.Router()

  // 1. Sağlık
  api.get('/saglik', (_istek, yanit) => {
    yanit.json({ durum: 'ok', zaman: new Date().toISOString(), urunSayisi: katalog.urunler.length })
  })

  // 2. Ürün listesi: filtre, sıralama, sayfalama
  api.get('/urunler', (istek, yanit) => {
    const q = istek.query
    const cinsiyet = secenekParam('cinsiyet', q.cinsiyet, CINSIYETLER)
    const kategori = listeParam('kategori', q.kategori)
    const marka = listeParam('marka', q.marka)
    const renk = listeParam('renk', q.renk)?.map(normallestir)
    const beden = listeParam('beden', q.beden)?.map(b => b.toLocaleUpperCase('tr'))
    const minFiyat = fiyatParam('minFiyat', q.minFiyat)
    const maxFiyat = fiyatParam('maxFiyat', q.maxFiyat)
    const indirimli = mantikParam('indirimli', q.indirimli)
    const siralama = secenekParam('siralama', q.siralama, URUN_SIRALAMA)
    const { sayfa, sayfaBoyutu } = sayfalamaParam(q)
    if (minFiyat !== undefined && maxFiyat !== undefined && minFiyat > maxFiyat) {
      throw gecersiz('"minFiyat", "maxFiyat" değerinden büyük olamaz.')
    }

    const sonuc = katalog.urunler.filter((u) => {
      if (cinsiyet && !cinsiyeteUygun(u, cinsiyet)) return false
      if (kategori && !kategori.includes(u.kategori)) return false
      if (marka && !marka.includes(u.marka)) return false
      if (renk && !renk.includes(normallestir(u.renk))) return false
      if (beden && !u.bedenler.some(b => beden.includes(b.toLocaleUpperCase('tr')) && !u.tukenBedenler.includes(b))) return false
      if (minFiyat !== undefined && u.fiyat < minFiyat) return false
      if (maxFiyat !== undefined && u.fiyat > maxFiyat) return false
      if (indirimli !== undefined && !!u.eskiFiyat !== indirimli) return false
      return true
    })
    yanit.json(sayfala(urunSirala(sonuc, siralama), sayfa, sayfaBoyutu))
  })

  // 3. Ürün detayı
  api.get('/urunler/:id', (istek, yanit) => {
    yanit.json(urunBul(katalog, idParam(istek)))
  })

  // 4. Benzer ürünler (aynı kategori ve uygun cinsiyet, farklı model, fiyata yakın en çok 8)
  api.get('/urunler/:id/benzer', (istek, yanit) => {
    const urun = urunBul(katalog, idParam(istek))
    const benzerler = katalog.urunler
      .filter(u => u.model !== urun.model && u.kategori === urun.kategori
        && (urun.cinsiyet === 'unisex' || cinsiyeteUygun(u, urun.cinsiyet)))
      .sort((a, b) => Math.abs(a.fiyat - urun.fiyat) - Math.abs(b.fiyat - urun.fiyat) || a.id - b.id)
      .slice(0, 8)
    yanit.json(benzerler)
  })

  // 5. Ürün yorumları: sıralama (en-yeni, puan) ve sayfalama
  api.get('/urunler/:id/yorumlar', (istek, yanit) => {
    const urun = urunBul(katalog, idParam(istek))
    const siralama = secenekParam('siralama', istek.query.siralama, YORUM_SIRALAMA) ?? 'en-yeni'
    const { sayfa, sayfaBoyutu } = sayfalamaParam(istek.query)
    const yorumlar = katalog.yorumlar
      .filter(y => y.urunId === urun.id)
      .sort((a, b) => (siralama === 'puan' ? b.puan - a.puan : 0) || b.tarih.localeCompare(a.tarih) || b.id - a.id)
    yanit.json(sayfala(yorumlar, sayfa, sayfaBoyutu))
  })

  // 6-7. Kategoriler
  api.get('/kategoriler', (_istek, yanit) => {
    yanit.json(katalog.kategoriler)
  })
  api.get('/kategoriler/:slug', (istek, yanit) => {
    const slug = slugParam(istek)
    const kategori = katalog.kategoriler.find(k => k.slug === slug)
    if (!kategori) throw bulunamadi(`"${slug}" kategorisi bulunamadı.`)
    yanit.json(kategori)
  })

  // 8-9. Markalar
  api.get('/markalar', (_istek, yanit) => {
    yanit.json(katalog.markalar)
  })
  api.get('/markalar/:slug', (istek, yanit) => {
    const slug = slugParam(istek)
    const marka = katalog.markalar.find(m => m.slug === slug)
    if (!marka) throw bulunamadi(`"${slug}" markası bulunamadı.`)
    yanit.json(marka)
  })

  // 10. Kampanyalar
  api.get('/kampanyalar', (_istek, yanit) => {
    yanit.json(katalog.kampanyalar)
  })

  // 11. Arama: ?q= zorunlu, sayfalı
  api.get('/arama', (istek, yanit) => {
    const q = metinParam('q', istek.query.q, 100)
    if (q === undefined) throw gecersiz('"q" parametresi zorunlu.')
    const { sayfa, sayfaBoyutu } = sayfalamaParam(istek.query)
    const markaAdlari = new Map(katalog.markalar.map(m => [m.slug, m.ad]))
    const sonuc = katalog.urunler.filter(u => aramaEslesir(u, markaAdlari.get(u.marka) ?? '', q))
    yanit.json(sayfala(sonuc, sayfa, sayfaBoyutu))
  })

  // 12. Mağazalar: ?sehir= isteğe bağlı
  api.get('/magazalar', (istek, yanit) => {
    const sehir = metinParam('sehir', istek.query.sehir, 40)
    const magazalar: Magaza[] = sehir === undefined
      ? katalog.magazalar
      : katalog.magazalar.filter(m => normallestir(m.sehir) === normallestir(sehir))
    yanit.json(magazalar)
  })

  app.use('/api', api)

  // Bilinmeyen yol
  app.use((_istek, _yanit, sonraki) => {
    sonraki(bulunamadi('Böyle bir uç nokta yok.'))
  })

  // Tutarlı hata biçimi. Beklenmeyen hatanın ayrıntısı istemciye gitmez.
  const hataYakala: ErrorRequestHandler = (hata: unknown, _istek, yanit, _sonraki) => {
    if (hata instanceof ApiHatasi) {
      yanit.status(hata.durum).json(hataGovdesi(hata.kod, hata.message))
      return
    }
    // Bozuk URL kodlaması gibi istemci kaynaklı hataları Express 400 olarak işaretler
    if (typeof hata === 'object' && hata !== null && 'status' in hata && hata.status === 400) {
      yanit.status(400).json(hataGovdesi('GECERSIZ_ISTEK', 'İstek çözümlenemedi.'))
      return
    }
    console.error('Beklenmeyen API hatası:', hata)
    yanit.status(500).json(hataGovdesi('SUNUCU_HATASI', 'Beklenmeyen bir hata oluştu.'))
  }
  app.use(hataYakala)

  return app
}
