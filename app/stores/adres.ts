import { defineStore } from 'pinia'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import type { KayitliAdres } from '~/types/adres'

export const useAdresStore = defineStore('adres', {
  state: () => ({
    liste: [] as KayitliAdres[],
    yuklendi: false,
    hata: ''
  }),

  actions: {
    sifirla() {
      this.liste = []
      this.yuklendi = false
      this.hata = ''
    },

    async yukle() {
      const k = useKullaniciStore().kullanici
      if (!k) return

      const { $db } = useNuxtApp()
      this.hata = ''
      try {
        const kayit = await getDoc(doc($db, 'adresler', k.uid))
        this.liste = kayit.exists() ? (kayit.data().liste ?? []) : []
      } catch (e: unknown) {
        console.error('Adresler yüklenemedi:', e)
        this.liste = []
        this.hata = 'Adreslerin yüklenemedi: ' + hataMesaji(e)
      } finally {
        this.yuklendi = true
      }
    },

    async kaydet(adres: KayitliAdres) {
      const k = useKullaniciStore().kullanici
      if (!k) throw new Error('Giriş yapmalısın.')

      const { $db } = useNuxtApp()
      const yeni = [...this.liste]
      const sira = yeni.findIndex(a => a.id === adres.id)
      if (sira > -1) yeni[sira] = adres
      else yeni.push(adres)

      await setDoc(doc($db, 'adresler', k.uid), { liste: JSON.parse(JSON.stringify(yeni)) })
      this.liste = yeni
    },

    // Verilen id'li adresi siler. Listede yoksa hiçbir şey yazmaz.
    async sil(id: string) {
      const k = useKullaniciStore().kullanici
      if (!k) throw new Error('Giriş yapmalısın.')
      if (!this.liste.some(a => a.id === id)) return

      const { $db } = useNuxtApp()
      const yeni = this.liste.filter(a => a.id !== id)
      await setDoc(doc($db, 'adresler', k.uid), { liste: JSON.parse(JSON.stringify(yeni)) })
      this.liste = yeni
    }
  }
})