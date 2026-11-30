import { defineStore } from 'pinia'
import { doc, getDoc, setDoc } from 'firebase/firestore'

export interface Fatura {
  tur: 'ozel' | 'sirket'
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

export interface Profil {
  ad: string
  soyad: string
  dogum: string
  tercih: 'kadin' | 'erkek' | ''
  fatura: Fatura
}

const bosFatura = (): Fatura => ({
  tur: 'ozel',
  ad: '',
  soyad: '',
  eposta: '',
  telKod: '+90',
  telefon: '',
  sokak: '',
  katDaire: '',
  postaKodu: '',
  sehir: '',
  mahalle: ''
})

const bosProfil = (): Profil => ({ ad: '', soyad: '', dogum: '', tercih: '', fatura: bosFatura() })

export const useProfilStore = defineStore('profil', {
  state: () => ({
    profil: bosProfil(),
    yuklendi: false
  }),

  actions: {
    async yukle() {
      const k = useKullaniciStore().kullanici
      if (!k) return

      const { $db } = useNuxtApp()
      try {
        const kayit = await getDoc(doc($db, 'profiller', k.uid))
        const veri = kayit.exists() ? kayit.data() : {}
        this.profil = { ...bosProfil(), ...veri, fatura: { ...bosFatura(), ...(veri.fatura ?? {}) } }
      } catch (e) {
        console.error('Profil yüklenemedi:', e)
        this.profil = bosProfil()
      } finally {
        this.yuklendi = true
      }
    },

    async kaydet(kismi: Partial<Profil>) {
      const k = useKullaniciStore().kullanici
      if (!k) throw new Error('Giriş yapmalısın.')

      const { $db } = useNuxtApp()
      const yeni = { ...this.profil, ...kismi }
      await setDoc(doc($db, 'profiller', k.uid), JSON.parse(JSON.stringify(yeni)))
      this.profil = yeni
    },

    sifirla() {
      this.profil = bosProfil()
      this.yuklendi = false
    }
  }
})