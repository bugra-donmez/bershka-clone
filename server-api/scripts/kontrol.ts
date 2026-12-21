// `npm run api:kontrol`: API'yi boş bir portta kendisi başlatır, uç noktaları dener, kendisi kapatır.
import type { AddressInfo } from 'node:net'
import { createApp } from '../src/app'

interface Yanit { durum: number, govde: unknown, baslik: Headers }

let sunucuAdresi = ''
let gecen = 0
const hatalar: string[] = []

async function al(yol: string, baslik: Record<string, string> = {}): Promise<Yanit> {
  const r = await fetch(sunucuAdresi + yol, { headers: baslik })
  return { durum: r.status, govde: await r.json() as unknown, baslik: r.headers }
}

function kontrol(ad: string, kosul: boolean, ayrinti = '') {
  if (kosul) {
    gecen++
    console.log(`  ok   ${ad}`)
  } else {
    hatalar.push(ad)
    console.log(`  HATA ${ad}${ayrinti ? ` (${ayrinti})` : ''}`)
  }
}

const nesne = (v: unknown): Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v) ? v as Record<string, unknown> : {}
const dizi = (v: unknown): unknown[] => (Array.isArray(v) ? v : [])

async function sayfaliOku(yol: string) {
  const y = await al(yol)
  const g = nesne(y.govde)
  return { durum: y.durum, veri: dizi(g.veri).map(nesne), toplam: g.toplam, sayfa: g.sayfa, sayfaBoyutu: g.sayfaBoyutu, toplamSayfa: g.toplamSayfa }
}

async function hataBekle(yol: string, durum: number, kod: string) {
  const y = await al(yol)
  const h = nesne(nesne(y.govde).hata)
  kontrol(`${yol} → ${durum} ${kod}`, y.durum === durum && h.kod === kod && typeof h.mesaj === 'string', `durum ${y.durum}`)
}

async function calistir() {
  const sunucu = createApp().listen(0)
  await new Promise<void>(coz => sunucu.once('listening', () => coz()))
  sunucuAdresi = `http://localhost:${(sunucu.address() as AddressInfo).port}`
  console.log(`API kontrolü ${sunucuAdresi}`)

  try {
    console.log('1. /api/saglik')
    const saglik = await al('/api/saglik')
    kontrol('200 ve durum ok', saglik.durum === 200 && nesne(saglik.govde).durum === 'ok')

    console.log('2. /api/urunler (adet, sayfalama, filtre, sıralama)')
    const tum = await sayfaliOku('/api/urunler?sayfaBoyutu=100')
    kontrol('100 ürün', tum.toplam === 100 && tum.veri.length === 100, `toplam ${String(tum.toplam)}`)
    const ilk = await sayfaliOku('/api/urunler')
    kontrol('varsayılan sayfa: 20 kayıt, 5 sayfa', ilk.veri.length === 20 && ilk.sayfa === 1 && ilk.sayfaBoyutu === 20 && ilk.toplamSayfa === 5)
    const ucuncu = await sayfaliOku('/api/urunler?sayfa=3&sayfaBoyutu=10')
    kontrol('sayfa 3 / boyut 10', ucuncu.veri.length === 10 && ucuncu.sayfa === 3 && ucuncu.toplamSayfa === 10)
    const bos = await sayfaliOku('/api/urunler?sayfa=99')
    kontrol('aşırı sayfa boş veri döner', bos.durum === 200 && bos.veri.length === 0 && bos.toplam === 100)
    const kadin = await sayfaliOku('/api/urunler?cinsiyet=kadin&sayfaBoyutu=100')
    kontrol('cinsiyet=kadin yalnız kadın/unisex', kadin.veri.length > 0 && kadin.veri.every(u => u.cinsiyet !== 'erkek'))
    const jean = await sayfaliOku('/api/urunler?kategori=jean&sayfaBoyutu=100')
    kontrol('kategori=jean', jean.veri.length > 0 && jean.veri.every(u => u.kategori === 'jean'))
    const markali = await sayfaliOku('/api/urunler?marka=lumora&sayfaBoyutu=100')
    kontrol('marka=lumora', markali.veri.length > 0 && markali.veri.every(u => u.marka === 'lumora'))
    const siyah = await sayfaliOku('/api/urunler?renk=siyah&sayfaBoyutu=100')
    kontrol('renk=siyah', siyah.veri.length > 0 && siyah.veri.every(u => u.renk === 'Siyah'))
    const mBeden = await sayfaliOku('/api/urunler?beden=M&sayfaBoyutu=100')
    kontrol('beden=M (stokta olan)', mBeden.veri.length > 0 && mBeden.veri.every(u => dizi(u.bedenler).includes('M') && !dizi(u.tukenBedenler).includes('M')))
    const aralik = await sayfaliOku('/api/urunler?minFiyat=500&maxFiyat=900&sayfaBoyutu=100')
    kontrol('minFiyat/maxFiyat', aralik.veri.length > 0 && aralik.veri.every(u => Number(u.fiyat) >= 500 && Number(u.fiyat) <= 900))
    const indirimli = await sayfaliOku('/api/urunler?indirimli=true&sayfaBoyutu=100')
    kontrol('indirimli=true', indirimli.veri.length > 0 && indirimli.veri.every(u => Number(u.eskiFiyat) > Number(u.fiyat)))
    const artan = await sayfaliOku('/api/urunler?siralama=fiyat-artan&sayfaBoyutu=100')
    kontrol('siralama=fiyat-artan', artan.veri.every((u, i, d) => i === 0 || Number(d[i - 1]?.fiyat) <= Number(u.fiyat)))
    const azalan = await sayfaliOku('/api/urunler?siralama=fiyat-azalan&sayfaBoyutu=100')
    kontrol('siralama=fiyat-azalan', azalan.veri.every((u, i, d) => i === 0 || Number(d[i - 1]?.fiyat) >= Number(u.fiyat)))
    const yeni = await sayfaliOku('/api/urunler?siralama=yeni&sayfaBoyutu=100')
    kontrol('siralama=yeni (id azalan)', Number(yeni.veri[0]?.id) === 164)
    const adli = await sayfaliOku('/api/urunler?siralama=ad&sayfaBoyutu=100')
    kontrol('siralama=ad', adli.veri.every((u, i, d) => i === 0 || String(d[i - 1]?.ad).localeCompare(String(u.ad), 'tr') <= 0))
    kontrol('tükenmiş ürün var', tum.veri.some(u => dizi(u.bedenler).length > 0 && dizi(u.tukenBedenler).length === dizi(u.bedenler).length))
    kontrol('tek bedenle kalmış ürün var', tum.veri.some(u => dizi(u.bedenler).length - dizi(u.tukenBedenler).length === 1 && dizi(u.bedenler).length > 1))
    kontrol('stok haritası döner ve tutarlı', tum.veri.every((u) => {
      const stok = nesne(u.stok)
      const bedenler = dizi(u.bedenler).map(String)
      const tuken = dizi(u.tukenBedenler).map(String)
      return bedenler.every(b => typeof stok[b] === 'number' && (Number(stok[b]) <= 0) === tuken.includes(b))
    }))
    const stokluTek = await al('/api/urunler/1')
    kontrol('tek ürün yanıtında stok var', Object.keys(nesne(nesne(stokluTek.govde).stok)).length > 0)
    const stokluBenzer = await al('/api/urunler/1/benzer')
    kontrol('benzer yanıtında stok var', dizi(stokluBenzer.govde).length > 0 && dizi(stokluBenzer.govde).map(nesne).every(u => Object.keys(nesne(u.stok)).length > 0))
    const aramaStok = await sayfaliOku('/api/arama?q=ceket&sayfaBoyutu=5')
    kontrol('arama yanıtında stok var', aramaStok.veri.length > 0 && aramaStok.veri.every(u => Object.keys(nesne(u.stok)).length > 0))

    console.log('3-5. /api/urunler/:id, benzer, yorumlar')
    const bir = await al('/api/urunler/1')
    kontrol('id 1 (Oversize Ceket)', bir.durum === 200 && nesne(bir.govde).ad === 'Oversize Ceket' && nesne(bir.govde).renkSayisi === 1)
    const yuzAltmis = await al('/api/urunler/164')
    kontrol('id 164 (Crop Sweatshirt)', yuzAltmis.durum === 200 && nesne(yuzAltmis.govde).ad === 'Crop Sweatshirt')
    const benzer = await al('/api/urunler/1/benzer')
    const benzerDizi = dizi(benzer.govde).map(nesne)
    kontrol('benzer: aynı kategori, en çok 8', benzer.durum === 200 && benzerDizi.length > 0 && benzerDizi.length <= 8 && benzerDizi.every(u => u.kategori === 'ceket' && u.id !== 1))
    const yorum = await sayfaliOku('/api/urunler/1/yorumlar?siralama=puan&sayfaBoyutu=2')
    kontrol('yorumlar puana göre, sayfalı', yorum.durum === 200 && yorum.veri.length > 0 && yorum.veri.length <= 2 && yorum.veri.every((y, i, d) => i === 0 || Number(d[i - 1]?.puan) >= Number(y.puan)))
    const yorumYeni = await sayfaliOku('/api/urunler/1/yorumlar?siralama=en-yeni')
    kontrol('yorumlar en yeniye göre', yorumYeni.veri.every((y, i, d) => i === 0 || String(d[i - 1]?.tarih) >= String(y.tarih)))
    const tumYorum = await Promise.all(Array.from({ length: 99 }, (_, i) => sayfaliOku(`/api/urunler/${i + 1}/yorumlar?sayfaBoyutu=100`)))
    const yorumToplam = tumYorum.reduce((t, y) => t + y.veri.length, 0) + (await sayfaliOku('/api/urunler/164/yorumlar?sayfaBoyutu=100')).veri.length
    kontrol('toplam 60 yorum', yorumToplam === 60, String(yorumToplam))

    console.log('6-10. kategoriler, markalar, kampanyalar')
    const kategoriler = await al('/api/kategoriler')
    kontrol('10 kategori', dizi(kategoriler.govde).length === 10)
    const kategori = await al('/api/kategoriler/jean')
    kontrol('/kategoriler/jean', kategori.durum === 200 && nesne(kategori.govde).slug === 'jean')
    const markalar = await al('/api/markalar')
    kontrol('8 marka', dizi(markalar.govde).length === 8)
    const marka = await al('/api/markalar/lumora')
    kontrol('/markalar/lumora', marka.durum === 200 && nesne(marka.govde).ad === 'Lumora')
    const kampanyalar = await al('/api/kampanyalar')
    kontrol('4 kampanya', dizi(kampanyalar.govde).length === 4)

    console.log('11. /api/arama')
    const arama = await sayfaliOku('/api/arama?q=tisort&sayfaBoyutu=5')
    kontrol('arama "tisort" (Türkçe karakter duyarsız)', arama.durum === 200 && arama.veri.length > 0 && arama.veri.length <= 5 && Number(arama.toplam) >= arama.veri.length)
    const aramaOlmayan = await sayfaliOku('/api/arama?q=zzzzqqq')
    kontrol('sonuçsuz arama boş döner', aramaOlmayan.durum === 200 && aramaOlmayan.toplam === 0 && aramaOlmayan.toplamSayfa === 0)

    console.log('12. /api/magazalar')
    const magazalar = await al('/api/magazalar')
    kontrol('8 mağaza', dizi(magazalar.govde).length === 8)
    const istanbul = await al('/api/magazalar?sehir=istanbul')
    kontrol('sehir=istanbul', dizi(istanbul.govde).length === 2 && dizi(istanbul.govde).map(nesne).every(m => m.sehir === 'İstanbul'))
    const yokSehir = await al('/api/magazalar?sehir=yokkent')
    kontrol('bilinmeyen şehir boş liste', yokSehir.durum === 200 && dizi(yokSehir.govde).length === 0)

    console.log('Hata durumları')
    for (const yol of [
      '/api/urunler?sayfa=0', '/api/urunler?sayfa=abc', '/api/urunler?sayfa=-1', '/api/urunler?sayfa=99999999999999999999',
      '/api/urunler?sayfaBoyutu=101', '/api/urunler?minFiyat=-5', '/api/urunler?minFiyat=abc', '/api/urunler?minFiyat=900&maxFiyat=100',
      '/api/urunler?siralama=rastgele', '/api/urunler?cinsiyet=cocuk', '/api/urunler?indirimli=evet',
      '/api/urunler?sayfa=1&sayfa=2', '/api/urunler/abc', '/api/urunler/0', '/api/urunler/1/yorumlar?siralama=x',
      '/api/arama', '/api/arama?q=', `/api/arama?q=${'a'.repeat(101)}`, '/api/kategoriler/BÜYÜK', '/api/urunler/%E0%A4%A'
    ]) await hataBekle(yol, 400, 'GECERSIZ_ISTEK')
    for (const yol of ['/api/urunler/5000', '/api/urunler/5000/benzer', '/api/urunler/5000/yorumlar', '/api/kategoriler/yok', '/api/markalar/yok', '/api/yok', '/yok']) {
      await hataBekle(yol, 404, 'BULUNAMADI')
    }

    console.log('CORS')
    const izinli = await al('/api/saglik', { Origin: 'http://localhost:3000' })
    kontrol('localhost:3000 izinli', izinli.baslik.get('access-control-allow-origin') === 'http://localhost:3000')
    const yabanci = await al('/api/saglik', { Origin: 'http://ornek.test' })
    kontrol('başka origin izinli değil', yabanci.baslik.get('access-control-allow-origin') === null)
  } finally {
    sunucu.closeAllConnections()
    await new Promise<void>(coz => sunucu.close(() => coz()))
  }

  console.log(`\n${gecen} kontrol geçti, ${hatalar.length} hata`)
  if (hatalar.length > 0) {
    console.log('Başarısız:\n- ' + hatalar.join('\n- '))
    process.exitCode = 1
  }
}

calistir().catch((e: unknown) => {
  console.error('Kontrol betiği çöktü:', e instanceof Error ? e.message : e)
  process.exitCode = 1
})
