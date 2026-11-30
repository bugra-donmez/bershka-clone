import { defineStore } from 'pinia'
import { addDoc, collection, doc, getDoc, getDocs, query, where } from 'firebase/firestore'
import type { SepetKalemi } from '~/stores/sepet'

export interface Adres {
  adSoyad: string
  telefon: string
  sehir: string
  adres: string
}

export interface SiparisKalemi {
  urunId: number
  ad: string
  fiyat: number
  beden: string
  renk: string
  adet: number
  gorsel: string
}

export interface TeslimatBilgisi {
  yontem: string
  baslik: string
  ucret: number
  magaza: string | null
}

export interface OdemeKaydi {
  tur: string
  marka: string
  taksit: number
}

export interface Siparis {
  id: string
  kullaniciId: string
  tarih: string
  urunler: SiparisKalemi[]
  adres: Adres
  altToplam?: number
  kargo?: number
  toplam: number
  teslimat?: TeslimatBilgisi
  odeme?: OdemeKaydi
  durum: string
}

export interface SiparisGirdisi {
  kalemler: SepetKalemi[]
  adres: Adres
  altToplam: number
  kargo: number
  toplam: number
  teslimat: TeslimatBilgisi
  odeme: OdemeKaydi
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

      const kayit = await addDoc(collection($db, 'siparisler'), veri)
      return kayit.id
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