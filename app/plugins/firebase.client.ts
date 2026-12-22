import { initializeApp } from 'firebase/app'
import { getAuth, onAuthStateChanged } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig().public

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