import { defineStore } from 'pinia'
import { doc, getDoc, setDoc } from 'firebase/firestore'

export interface KayitliAdres {
  id: string
  ad: string
  soyad: string
  eposta: string
  telKod: string
  telefon: string
  sokak: string
  katDaire: string
  postaKodu: string
  sehir: string
  mahalle: string
}

export const useAdresStore = defineStore('adres', {
  state: () => ({
    liste: [] as KayitliAdres[],
    yuklendi: false
  }),

  actions: {
    sifirla() {
      this.liste = []
      this.yuklendi = false
    },

    async yukle() {
      const k = useKullaniciStore().kullanici
      if (!k) return

      const { $db } = useNuxtApp()
      try {
        const kayit = await getDoc(doc($db, 'adresler', k.uid))
        this.liste = kayit.exists() ? (kayit.data().liste ?? []) : []
      } catch (e) {
        console.error('Adresler yüklenemedi:', e)
        this.liste = []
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
    }
  }
})