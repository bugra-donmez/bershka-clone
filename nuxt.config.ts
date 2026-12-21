// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  future: { compatibilityVersion: 4 },
  components: [{ path: '~/components', pathPrefix: false }],
  css: ['~/assets/css/main.css'],

app: {
  // Sayfa geçişi: kısa opaklık animasyonu (stil main.css içinde)
  pageTransition: { name: 'sayfa', mode: 'out-in' },
  head: {
    // Her sayfanın başlığı "<sayfa> | Bershka Klonu" olur
    titleTemplate: '%s | Bershka Klonu',
    link: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap'
      }
    ]
  }
},
  modules: ['@pinia/nuxt', 'pinia-plugin-persistedstate/nuxt'],
  routeRules: {
    // SSG: derleme sırasında önceden üretilen sabit içerik sayfaları
    '/hakkimizda': { prerender: true }, // sabit metin
    '/gizlilik': { prerender: true }, // sabit metin
    '/iade-kosullari': { prerender: true }, // sabit metin
    '/kullanim-kosullari': { prerender: true }, // sabit metin
    // SSR: arama motoru ve ilk yükleme hızı için sunucuda üretilen sayfalar
    '/': { ssr: true }, // ana sayfa, ürün şeridi
    '/kadin': { ssr: true }, // kadın ana sayfası
    '/erkek': { ssr: true }, // erkek ana sayfası
    '/kadin/**': { ssr: true }, // kadın kategori listeleri
    '/erkek/**': { ssr: true }, // erkek kategori listeleri
    '/urun/**': { ssr: true }, // ürün detayı, ürüne özgü başlık
    // CSR: giriş yapmış kullanıcıya özel, tarayıcıda çizilen sayfalar
    '/sepet': { ssr: false }, // sepet kullanıcıya özel
    '/hesap/**': { ssr: false } // hesap sayfaları kullanıcıya özel
  },
  runtimeConfig: {
    public: {
      // Express katalog API'sinin tabanı (NUXT_PUBLIC_API_BASE ile değiştirilir)
      apiBase: 'http://localhost:3001',
      firebaseApiKey: '',
      firebaseAuthDomain: '',
      firebaseProjectId: '',
      firebaseStorageBucket: '',
      firebaseMessagingSenderId: '',
      firebaseAppId: ''
    }
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  typescript: { strict: true }
})
