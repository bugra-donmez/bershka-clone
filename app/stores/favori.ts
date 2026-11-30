import { defineStore } from 'pinia'
import { arrayRemove, arrayUnion, doc, getDoc, setDoc } from 'firebase/firestore'
import type { Firestore } from 'firebase/firestore'

const MISAFIR_SURE_MS = 15 * 60 * 1000
let uyariZamanlayici: ReturnType<typeof setTimeout> | undefined

// Giriş yapmışsa Firestore listesini, yapmamışsa misafir listesini verir
function aktifListe(state: { idler: number[]; misafirIdler: number[] }) {
  const girisli = !!useKullaniciStore().kullanici
  return girisli ? state.idler : state.misafirIdler
}

export const useFavoriStore = defineStore('favori', {
  state: () => ({
    idler: [] as number[],
    misafirIdler: [] as number[],
    misafirBitis: null as number | null,
    uyari: false,
    hazir: false
  }),

  getters: {
    adet: (state) => aktifListe(state).length,
    favoriMi: (state) => (id: number) => aktifListe(state).includes(id)
  },

  actions: {
    // Misafir favorilerinin süresi dolduysa siler
    sureKontrol() {
      if (this.misafirBitis && Date.now() > this.misafirBitis) {
        this.misafirIdler = []
        this.misafirBitis = null
      }
    },

    // Giriş yapılınca: misafir favorilerini Firestore'a taşı, sonra oku
    async yukle(db: Firestore, uid: string) {
      this.sureKontrol()
      try {
        const ref = doc(db, 'favoriler', uid)

        if (this.misafirIdler.length > 0) {
          await setDoc(ref, { urunIdleri: arrayUnion(...this.misafirIdler) }, { merge: true })
          this.misafirIdler = []
          this.misafirBitis = null
        }

        const kayit = await getDoc(ref)
        this.idler = kayit.exists() ? (kayit.data().urunIdleri ?? []) : []
      } catch (e) {
        console.error('Favoriler yüklenemedi:', e)
        this.idler = []
      } finally {
        this.hazir = true
      }
    },

    // Çıkış yapılınca
    temizle() {
      this.idler = []
      this.hazir = true
    },

    misafirDegistir(id: number) {
  this.sureKontrol()

  if (this.misafirIdler.includes(id)) {
    this.misafirIdler = this.misafirIdler.filter(x => x !== id)
    if (this.misafirIdler.length === 0) this.misafirBitis = null
    return
  }

  this.misafirIdler.push(id)
  if (!this.misafirBitis) this.misafirBitis = Date.now() + MISAFIR_SURE_MS

  // Ekleme anında kısa süreli uyarı göster
  this.uyari = true
  clearTimeout(uyariZamanlayici)
  uyariZamanlayici = setTimeout(() => (this.uyari = false), 6000)
},

    async degistir(id: number) {
      const kullanici = useKullaniciStore().kullanici

      if (!kullanici) {
        this.misafirDegistir(id)
        return
      }

      const { $db } = useNuxtApp()
      const ref = doc($db, 'favoriler', kullanici.uid)
      const eskiListe = [...this.idler]

      try {
        if (this.idler.includes(id)) {
          this.idler = this.idler.filter(x => x !== id)
          await setDoc(ref, { urunIdleri: arrayRemove(id) }, { merge: true })
        } else {
          this.idler.push(id)
          await setDoc(ref, { urunIdleri: arrayUnion(id) }, { merge: true })
        }
      } catch (e) {
        console.error('Favori güncellenemedi:', e)
        this.idler = eskiListe
      }
    }
  },

  persist: {
    pick: ['misafirIdler', 'misafirBitis']
  }
})