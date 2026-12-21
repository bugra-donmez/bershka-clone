import { defineStore } from 'pinia'
import { collection, doc, getDoc, getDocs, query, runTransaction, where } from 'firebase/firestore'
import type { StokHaritasi, StokKaydi } from '~/types/katalog'
import type { SepetKalemi } from '~/types/sepet'
import type { Siparis, SiparisGirdisi, SiparisKalemi } from '~/types/siparis'

// Sipariş sırasında bir bedenin stoğu yetmediğinde fırlatılır
export class StokYetersiz extends Error {
  constructor(public urunId: number, public urunAd: string, public beden: string) {
    super(`Stokta yok: ${urunAd} (${beden})`)
    this.name = 'StokYetersiz'
  }
}

// Sipariş yoksa, kullanıcıya ait değilse ya da "Hazırlanıyor" durumunda değilse (ör. zaten iade edilmişse) fırlatılır
export class IadeYapilamaz extends Error {
  constructor(public siparisId: string, neden: string) {
    super(`İade yapılamaz (${siparisId}): ${neden}`)
    this.name = 'IadeYapilamaz'
  }
}

export const useSiparisStore = defineStore('siparis', {
  state: () => ({
    siparisler: [] as Siparis[],
    yukleniyor: false
  }),

  actions: {
    sifirla() {
      this.siparisler = []
      this.yukleniyor = false
    },

    async siparisVer(g: SiparisGirdisi) {
      const { $db } = useNuxtApp()
      const kullanici = useKullaniciStore().kullanici
      if (!kullanici) throw new Error('Sipariş için giriş yapmalısın.')

      const veri = {
        kullaniciId: kullanici.uid,
        tarih: new Date().toISOString(),
        urunler: g.kalemler.map(k => ({
          urunId: k.urun.id,
          ad: k.urun.ad,
          fiyat: k.urun.fiyat,
          beden: k.beden,
          renk: k.renk,
          adet: k.adet,
          gorsel: k.urun.gorsel
        })),
        adres: g.adres,
        altToplam: g.altToplam,
        kargo: g.kargo,
        toplam: g.toplam,
        teslimat: g.teslimat,
        odeme: g.odeme,
        durum: 'Hazırlanıyor'
      }

      // Kalemleri ürün numarasına göre grupla: her ürün dokümanı bir kez okunur ve bir kez yazılır
      const gruplar = new Map<number, SepetKalemi[]>()
      for (const k of g.kalemler) {
        gruplar.set(k.urun.id, [...(gruplar.get(k.urun.id) ?? []), k])
      }

      // Başlangıç stoğu katalogdadır (stoklar/{id} dokümanı yoksa kullanılır). Transaction'dan önce yüklenir.
      const katalog = useKatalogStore()
      await katalog.tumunuGetir()

      const sonuc = await runTransaction($db, async (tx) => {
        // 1) Önce tüm okumalar. Güncel stok stoklar/{id} dokümanındadır, yoksa katalogdaki başlangıç stoğu kullanılır.
        const okunanlar = await Promise.all(
          [...gruplar.entries()].map(async ([id, kalemler]) => {
            const ref = doc($db, 'stoklar', String(id))
            return { id, ref, kalemler, snap: await tx.get(ref) }
          })
        )

        // 2) Kontrol ve yeni stok haritaları. Burada hata fırlarsa hiçbir şey yazılmaz.
        const guncellemeler = okunanlar.map(({ id, ref, kalemler, snap }) => {
          const baslangic = katalog.idyeGoreBul(id)?.stok
          const kaynak = snap.exists() ? (snap.data() as StokKaydi).stok : baslangic
          if (!kaynak) throw new Error(`Ürün katalogda bulunamadı: ${kalemler[0]?.urun.ad ?? id}`)

          const stok: StokHaritasi = { ...kaynak }
          for (const k of kalemler) {
            const mevcut = stok[k.beden] ?? 0
            if (mevcut < k.adet) {
              throw new StokYetersiz(k.urun.id, k.urun.ad, k.beden)
            }
            stok[k.beden] = mevcut - k.adet
          }
          return { id, ref, stok }
        })

        // 3) Yazmalar: stok haritası bütün olarak (doküman yoksa oluşur), sonra sipariş
        for (const { ref, stok } of guncellemeler) {
          tx.set(ref, { stok })
        }
        const siparisRef = doc(collection($db, 'siparisler'))
        tx.set(siparisRef, veri)
        return { siparisId: siparisRef.id, guncellemeler }
      })

      // Başarılı olunca yerel stok da güncellenir
      for (const { id, stok } of sonuc.guncellemeler) katalog.stokGuncelle(id, stok)
      return sonuc.siparisId
    },

    // Siparişin tamamını iade eder: stok geri yazılır, durum "İade edildi" olur
    async iadeEt(id: string) {
      const { $db } = useNuxtApp()
      const kullanici = useKullaniciStore().kullanici
      if (!kullanici) throw new IadeYapilamaz(id, 'giriş yapılmamış')

      // Başlangıç stoğu katalogdadır (stoklar/{id} dokümanı yoksa ondan oluşturulur)
      const katalog = useKatalogStore()
      await katalog.tumunuGetir()

      const geriYazilanlar = await runTransaction($db, async (tx) => {
        // 1) Önce tüm okumalar: sipariş, sonra siparişteki her stok dokümanı (bir kez)
        const siparisRef = doc($db, 'siparisler', id)
        const siparisSnap = await tx.get(siparisRef)
        if (!siparisSnap.exists()) throw new IadeYapilamaz(id, 'sipariş bulunamadı')

        const siparis = siparisSnap.data() as Omit<Siparis, 'id'>
        if (siparis.kullaniciId !== kullanici.uid) throw new IadeYapilamaz(id, 'sipariş kullanıcıya ait değil')
        if (siparis.durum !== 'Hazırlanıyor') throw new IadeYapilamaz(id, `durum: ${siparis.durum}`)

        const gruplar = new Map<number, SiparisKalemi[]>()
        for (const k of siparis.urunler) {
          gruplar.set(k.urunId, [...(gruplar.get(k.urunId) ?? []), k])
        }

        const okunanlar = await Promise.all(
          [...gruplar.entries()].map(async ([urunId, kalemler]) => {
            const ref = doc($db, 'stoklar', String(urunId))
            return { urunId, ref, kalemler, snap: await tx.get(ref) }
          })
        )

        // 2) Yazmalar. Doküman yoksa katalogdaki başlangıç stoğundan oluşturulur; katalogda da yoksa
        // (silinmiş ürün) atlanır, iade yine tamamlanır.
        const yazilanlar: Array<{ id: number, stok: StokHaritasi }> = []
        for (const { urunId, ref, kalemler, snap } of okunanlar) {
          const kaynak = snap.exists() ? (snap.data() as StokKaydi).stok : katalog.idyeGoreBul(urunId)?.stok
          if (!kaynak) continue
          const stok: StokHaritasi = { ...kaynak }
          for (const k of kalemler) {
            stok[k.beden] = (stok[k.beden] ?? 0) + k.adet
          }
          tx.set(ref, { stok })
          yazilanlar.push({ id: urunId, stok })
        }
        tx.update(siparisRef, { durum: 'İade edildi', iadeTarihi: new Date().toISOString() })
        return yazilanlar
      })

      // Başarılı olunca yerel stok da güncellenir
      for (const { id: urunId, stok } of geriYazilanlar) katalog.stokGuncelle(urunId, stok)

      // Yerel listeyi de güncelle
      const yerel = this.siparisler.find(s => s.id === id)
      if (yerel) {
        yerel.durum = 'İade edildi'
        yerel.iadeTarihi = new Date().toISOString()
      }
    },

    async siparisleriGetir() {
      const { $db } = useNuxtApp()
      const kullanici = useKullaniciStore().kullanici
      if (!kullanici) return

      this.siparisler = []
      this.yukleniyor = true
      try {
        const sonuc = await getDocs(
          query(collection($db, 'siparisler'), where('kullaniciId', '==', kullanici.uid))
        )
        this.siparisler = sonuc.docs
          .map(d => ({ id: d.id, ...(d.data() as Omit<Siparis, 'id'>) }))
          .sort((a, b) => b.tarih.localeCompare(a.tarih))
      } finally {
        this.yukleniyor = false
      }
    },

    async tekSiparis(id: string) {
      const { $db } = useNuxtApp()
      const kullanici = useKullaniciStore().kullanici

      const kayit = await getDoc(doc($db, 'siparisler', id))
      if (!kayit.exists()) return null

      const veri = kayit.data() as Omit<Siparis, 'id'>
      if (veri.kullaniciId !== kullanici?.uid) return null

      return { id: kayit.id, ...veri } as Siparis
    }
  }
})