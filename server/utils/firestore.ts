import { getApp, getApps, initializeApp } from 'firebase/app'
import { collection, doc, getDoc, getDocs, getFirestore, query, where } from 'firebase/firestore'
import type { H3Event } from 'h3'
import type { Urun } from '../../app/types/urun'

// Sunucuda Firebase client SDK, kimlik doğrulamasız (yalnızca urunler okuması).
function sunucuDb(event: H3Event) {
  const c = useRuntimeConfig(event).public
  const app = getApps().find(a => a.name === 'sunucu') ?? initializeApp({
    apiKey: c.firebaseApiKey,
    authDomain: c.firebaseAuthDomain,
    projectId: c.firebaseProjectId,
    storageBucket: c.firebaseStorageBucket,
    messagingSenderId: c.firebaseMessagingSenderId,
    appId: c.firebaseAppId
  }, 'sunucu')
  return getFirestore(getApp(app.name))
}

type Kayit = Omit<Urun, 'tukenBedenler' | 'renkSayisi' | 'kardesler'> & {
  stok?: Record<string, number>
}

// Kayıttan okuma sırasında türetilen alanlar: tukenBedenler, renkSayisi, kardesler.
function urunUret(k: Kayit, ayniModel: Kayit[]): Urun {
  const { stok: ham, ...kayit } = k
  const stok = ham ?? {}
  const bedenler = k.bedenler ?? []
  const kardesler = [...ayniModel].sort((a, b) => a.id - b.id)

  // Ham stok istemciye gitmez; arayüz yalnızca türetilen tukenBedenler'i kullanır
  return {
    ...kayit,
    alt: k.alt ?? [],
    gorseller: k.gorseller ?? [],
    bedenler,
    tukenBedenler: bedenler.filter(b => (stok[b] ?? 0) <= 0),
    tukenBoylar: k.tukenBoylar ?? [],
    bilesim: k.bilesim ?? [],
    bakim: k.bakim ?? [],
    renkSayisi: kardesler.length,
    kardesler: kardesler.map(x => ({ id: x.id, renk: x.renk, gorsel: x.gorsel }))
  }
}

export async function urunleriOku(event: H3Event): Promise<Urun[]> {
  const sonuc = await getDocs(collection(sunucuDb(event), 'urunler'))
  const kayitlar = sonuc.docs.map(d => d.data() as Kayit).sort((a, b) => a.id - b.id)
  return kayitlar.map(k => urunUret(k, kayitlar.filter(x => x.model === k.model)))
}

export async function urunOku(event: H3Event, id: string): Promise<Urun | null> {
  const db = sunucuDb(event)
  const tek = await getDoc(doc(db, 'urunler', id))
  if (!tek.exists()) return null

  const k = tek.data() as Kayit
  const ayni = await getDocs(query(collection(db, 'urunler'), where('model', '==', k.model)))
  return urunUret(k, ayni.docs.map(d => d.data() as Kayit))
}
