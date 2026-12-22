import { initializeApp } from 'firebase/app'
import { getAuth, onAuthStateChanged, type Auth } from 'firebase/auth'
import { getFirestore, type Firestore } from 'firebase/firestore'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig().public

  // Yapılandırma yoksa Firebase başlatılmaz; site katalog API'siyle misafir olarak açılır.
  if (!config.firebaseApiKey) {
    console.warn('Firebase yapılandırması boş (.env): giriş ve kullanıcı verisi kapalı.')
    // Oturuma bağlı ekranlar beklemede kalmasın diye "misafir" durumu hazır sayılır
    useKullaniciStore().hazir = true
    useFavoriStore().temizle()
    useSepetStore().oturumKapandi()
    // `$auth` ve `$db` bu durumda tanımsızdır; tip, store'lardaki kullanım değişmesin diye korunur
    return {
      provide: { auth: undefined as unknown as Auth, db: undefined as unknown as Firestore }
    }
  }

  const app = initializeApp({
    apiKey: config.firebaseApiKey,
    authDomain: config.firebaseAuthDomain,
    projectId: config.firebaseProjectId,
    storageBucket: config.firebaseStorageBucket,
    messagingSenderId: config.firebaseMessagingSenderId,
    appId: config.firebaseAppId
  })

  const auth = getAuth(app)
  const db = getFirestore(app)

  onAuthStateChanged(auth, async (user) => {
  const store = useKullaniciStore()
  const favori = useFavoriStore()
  const sepet = useSepetStore()

  store.kullanici = user
    ? { uid: user.uid, email: user.email ?? '', ad: user.displayName ?? '' }
    : null
  store.hazir = true

  if (user) {
    await Promise.all([favori.yukle(db, user.uid), sepet.yukle(db, user.uid)])
  } else {
    favori.temizle()
    sepet.oturumKapandi()
    useAdresStore().sifirla()
    useSiparisStore().sifirla()
    useProfilStore().sifirla()
    useYorumStore().sifirla()
  }
})

  return {
    provide: { auth, db }
  }
})