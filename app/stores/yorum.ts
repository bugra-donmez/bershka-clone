import { defineStore } from 'pinia'
import { collection, deleteDoc, doc, getDocs, query, setDoc, where } from 'firebase/firestore'
import type { KullaniciYorumu, YorumGirdisi } from '~/types/yorum'

// Firestore hatalarını Türkçe, anlaşılır mesaja çevirir
function yorumHatasi(e: unknown, varsayilan: string): string {
  const kod = hataKodu(e)
  if (kod === 'permission-denied') return 'Bu işlem için yetkin yok. Giriş yaptığından emin ol.'
  if (kod === 'unavailable') return 'Sunucuya ulaşılamadı, bağlantını kontrol et.'
  return varsayilan
}

function yeniEskiSirala(liste: KullaniciYorumu[]) {
  return [...liste].sort((a, b) => b.tarih.localeCompare(a.tarih))
}

// Kullanıcıların Firestore `yorumlar` koleksiyonundaki yorumları. Kalıcı değildir.
// Belge kimliği `{uid}_{urunId}`: kullanıcı başına ürün başına tek yorum.
export const useYorumStore = defineStore('yorum', {
  state: () => ({
    // Son yüklenen ürünün (Firestore) yorumları
    urunId: null as number | null,
    urunYorumlari: [] as KullaniciYorumu[],
    urunHazir: false,
    urunYukleniyor: false,
    urunHata: '',
    // Giriş yapmış kullanıcının tüm yorumları
    benimYorumlarim: [] as KullaniciYorumu[],
    benimHazir: false,
    benimYukleniyor: false,
    benimHata: ''
  }),

  getters: {
    // Giriş yapmış kullanıcının bu ürüne yazdığı yorum
    benimYorumum: state => (urunId: number): KullaniciYorumu | undefined => {
      const uid = useKullaniciStore().kullanici?.uid
      return uid ? state.urunYorumlari.find(y => y.uid === uid && y.urunId === urunId) : undefined
    }
  },

  actions: {
    sifirla() {
      this.urunId = null
      this.urunYorumlari = []
      this.urunHazir = false
      this.urunHata = ''
      this.benimYorumlarim = []
      this.benimHazir = false
      this.benimHata = ''
    },

    // Yazar adı: adın ilk sözcüğü + soyadın baş harfi; ad yoksa "Müşteri"
    yazarAdi(): string {
      const k = useKullaniciStore().kullanici
      const profil = useProfilStore().profil
      // Profilde ad varsa profil, yoksa kayıt sırasındaki görünen ad ("Ad Soyad") kullanılır
      const parcalar = profil.ad.trim()
        ? [profil.ad.trim().split(/\s+/)[0] ?? '', profil.soyad.trim()]
        : (k?.ad ?? '').trim().split(/\s+/).filter(Boolean)
      const ilkAd = parcalar[0] ?? ''
      if (!ilkAd) return 'Müşteri'
      const soyad = parcalar.length > 1 ? (parcalar[parcalar.length - 1] ?? '') : ''
      return soyad ? `${ilkAd} ${soyad.charAt(0).toLocaleUpperCase('tr')}.` : ilkAd
    },

    // Bir ürünün kullanıcı yorumlarını getirir (yalnızca tarayıcıda çağrılır)
    async urunYorumlariniGetir(urunId: number): Promise<void> {
      this.urunYukleniyor = true
      this.urunHata = ''
      if (this.urunId !== urunId) {
        this.urunId = urunId
        this.urunYorumlari = []
        this.urunHazir = false
      }
      try {
        const { $db } = useNuxtApp()
        const sonuc = await getDocs(query(collection($db, 'yorumlar'), where('urunId', '==', urunId)))
        this.urunYorumlari = yeniEskiSirala(sonuc.docs.map(d => d.data() as KullaniciYorumu))
        this.urunHazir = true
      } catch (e: unknown) {
        console.error('Ürün yorumları yüklenemedi:', e)
        this.urunYorumlari = []
        this.urunHata = yorumHatasi(e, 'Yorumlar yüklenemedi.')
      } finally {
        this.urunYukleniyor = false
      }
    },

    // Giriş yapmış kullanıcının kendi yorumlarını getirir
    async benimYorumlarimiGetir(): Promise<void> {
      const k = useKullaniciStore().kullanici
      if (!k) return
      this.benimYukleniyor = true
      this.benimHata = ''
      try {
        const { $db } = useNuxtApp()
        const sonuc = await getDocs(query(collection($db, 'yorumlar'), where('uid', '==', k.uid)))
        this.benimYorumlarim = yeniEskiSirala(sonuc.docs.map(d => d.data() as KullaniciYorumu))
        this.benimHazir = true
      } catch (e: unknown) {
        console.error('Yorumların yüklenemedi:', e)
        this.benimHata = yorumHatasi(e, 'Yorumların yüklenemedi.')
      } finally {
        this.benimYukleniyor = false
      }
    },

    // Yorum ekler ya da (aynı ürüne daha önce yazılmışsa) günceller. Hata olursa Türkçe mesajlı Error fırlatır.
    async kaydet(urunId: number, girdi: YorumGirdisi): Promise<void> {
      const k = useKullaniciStore().kullanici
      if (!k) throw new Error('Yorum yazmak için giriş yapmalısın.')

      const yorum: KullaniciYorumu = {
        uid: k.uid,
        urunId,
        puan: girdi.puan,
        baslik: girdi.baslik.trim(),
        metin: girdi.metin.trim(),
        yazar: this.yazarAdi(),
        tarih: new Date().toISOString()
      }

      try {
        const { $db } = useNuxtApp()
        await setDoc(doc($db, 'yorumlar', `${k.uid}_${urunId}`), yorum)
      } catch (e: unknown) {
        console.error('Yorum kaydedilemedi:', e)
        throw new Error(yorumHatasi(e, 'Yorum kaydedilemedi, tekrar dene.'))
      }

      const degistir = (liste: KullaniciYorumu[]) =>
        yeniEskiSirala([yorum, ...liste.filter(y => !(y.uid === k.uid && y.urunId === urunId))])
      if (this.urunId === urunId) this.urunYorumlari = degistir(this.urunYorumlari)
      if (this.benimHazir) this.benimYorumlarim = degistir(this.benimYorumlarim)
    },

    // Kullanıcının kendi yorumunu siler
    async sil(urunId: number): Promise<void> {
      const k = useKullaniciStore().kullanici
      if (!k) throw new Error('Giriş yapmalısın.')

      try {
        const { $db } = useNuxtApp()
        await deleteDoc(doc($db, 'yorumlar', `${k.uid}_${urunId}`))
      } catch (e: unknown) {
        console.error('Yorum silinemedi:', e)
        throw new Error(yorumHatasi(e, 'Yorum silinemedi, tekrar dene.'))
      }

      const cikar = (y: KullaniciYorumu) => !(y.uid === k.uid && y.urunId === urunId)
      this.urunYorumlari = this.urunYorumlari.filter(cikar)
      this.benimYorumlarim = this.benimYorumlarim.filter(cikar)
    }
  }
})
