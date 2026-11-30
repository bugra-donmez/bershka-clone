import { defineStore } from 'pinia'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import type { Firestore } from 'firebase/firestore'
import type { Urun } from '~/types/urun'

export interface SepetKalemi {
  anahtar: string
  urun: Urun
  beden: string
  renk: string
  adet: number
}

function anahtarOlustur(id: number, beden: string, renk: string) {
  return `${id}-${beden}-${renk}`
}

// Giriş yapmışsa Firestore sepetini, yapmamışsa misafir sepetini verir
function aktifListe(state: { kalemler: SepetKalemi[]; misafirKalemler: SepetKalemi[] }) {
  return useKullaniciStore().kullanici ? state.kalemler : state.misafirKalemler
}

export const useSepetStore = defineStore('sepet', {
  state: () => ({
    kalemler: [] as SepetKalemi[],
    misafirKalemler: [] as SepetKalemi[],
    hazir: false
  }),

  getters: {
    liste: (state) => aktifListe(state),
    toplamAdet: (state) => aktifListe(state).reduce((t, k) => t + k.adet, 0),
    toplamFiyat: (state) => aktifListe(state).reduce((t, k) => t + k.urun.fiyat * k.adet, 0)
  },

  actions: {
    // Giriş yapılınca: misafir sepetini Firestore sepetiyle birleştir
    async yukle(db: Firestore, uid: string) {
      try {
        const ref = doc(db, 'sepetler', uid)
        const kayit = await getDoc(ref)
        const liste: SepetKalemi[] = kayit.exists() ? (kayit.data().kalemler ?? []) : []

        if (this.misafirKalemler.length > 0) {
          for (const m of this.misafirKalemler) {
            const mevcut = liste.find(k => k.anahtar === m.anahtar)
            if (mevcut) {
              mevcut.adet += m.adet
            } else {
              liste.push(m)
            }
          }
          this.misafirKalemler = []
          await setDoc(ref, { kalemler: JSON.parse(JSON.stringify(liste)) })
        }

        this.kalemler = liste
      } catch (e) {
        console.error('Sepet yüklenemedi:', e)
        this.kalemler = []
      } finally {
        this.hazir = true
      }
    },

    // Çıkış yapılınca ekrandaki sepeti boşalt (Firestore'a dokunmaz)
    oturumKapandi() {
      this.kalemler = []
      this.hazir = true
    },

    // Giriş yapmışsa sepetin son halini Firestore'a yazar
    async kaydet() {
      const kullanici = useKullaniciStore().kullanici
      if (!kullanici) return

      const { $db } = useNuxtApp()
      try {
        await setDoc(doc($db, 'sepetler', kullanici.uid), {
          kalemler: JSON.parse(JSON.stringify(this.kalemler))
        })
      } catch (e) {
        console.error('Sepet kaydedilemedi:', e)
      }
    },

    ekle(urun: Urun, beden: string, renk: string) {
      const anahtar = anahtarOlustur(urun.id, beden, renk)
      const mevcut = this.liste.find(k => k.anahtar === anahtar)
      if (mevcut) {
        mevcut.adet++
      } else {
        this.liste.push({ anahtar, urun, beden, renk, adet: 1 })
      }
      this.kaydet()
    },
        // GERİ AL için: silinen kalemi olduğu gibi geri koyar
    kalemEkle(kalem: SepetKalemi) {
      const mevcut = this.liste.find(k => k.anahtar === kalem.anahtar)
      if (mevcut) {
        mevcut.adet += kalem.adet
      } else {
        this.liste.push(kalem)
      }
      this.kaydet()
    },

    artir(anahtar: string) {
      const kalem = this.liste.find(k => k.anahtar === anahtar)
      if (kalem) kalem.adet++
      this.kaydet()
    },

    azalt(anahtar: string) {
      const kalem = this.liste.find(k => k.anahtar === anahtar)
      if (!kalem) return
      kalem.adet--
      if (kalem.adet <= 0) {
        this.sil(anahtar)
      } else {
        this.kaydet()
      }
    },

    sil(anahtar: string) {
      const sira = this.liste.findIndex(k => k.anahtar === anahtar)
      if (sira > -1) this.liste.splice(sira, 1)
      this.kaydet()
    },

    temizle() {
      this.liste.splice(0)
      this.kaydet()
    }
  },

  persist: {
    pick: ['misafirKalemler']
  }
})