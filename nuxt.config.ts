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
    titleTemplate: '%s | Bershka Klonu'
  }
},
  modules: ['@pinia/nuxt', 'pinia-plugin-persistedstate/nuxt'],
  // generate yalnızca routeRules'taki SSG sayfalarını ve ana sayfayı üretir; bağlantılar taranmaz
  nitro: { prerender: { crawlLinks: false } },
  routeRules: {
    // SSG: derleme sırasında önceden üretilen sabit içerik sayfaları
    '/hakkimizda': { prerender: true }, // sabit metin
    '/gizlilik': { prerender: true }, // sabit metin
    '/iade-kosullari': { prerender: true }, // sabit metin
    '/kullanim-kosullari': { prerender: true }, // sabit metin
    '/sss': { prerender: true }, // sabit metin
    '/iletisim': { prerender: true }, // sabit metin, form tarayıcıda çalışır
    // SSR: arama motoru ve ilk yükleme hızı için sunucuda üretilen sayfalar
    '/': { ssr: true }, // ana sayfa, ürün şeridi
    '/kadin': { ssr: true }, // kadın ana sayfası
    '/erkek': { ssr: true }, // erkek ana sayfası
    '/kadin/**': { ssr: true }, // kadın kategori listeleri
    '/erkek/**': { ssr: true }, // erkek kategori listeleri
    '/urun/**': { ssr: true }, // ürün detayı, ürüne özgü başlık
    '/urunler': { ssr: true }, // tüm ürünler listesi
    '/arama': { ssr: true }, // arama sonuçları
    '/markalar': { ssr: true }, // marka listesi
    '/marka/**': { ssr: true }, // marka sayfası
    '/kampanyalar': { ssr: true }, // kampanyalar
    // CSR: oturuma ya da tarayıcıdaki veriye bağlı, tarayıcıda çizilen sayfalar
    '/sepet': { ssr: false }, // sepet kullanıcıya özel
    '/odeme': { ssr: false }, // ödeme adımları, giriş ve sepet gerekir
    '/siparis-alindi/**': { ssr: false }, // kullanıcının siparişi
    '/favoriler': { ssr: false }, // favoriler kullanıcıya özel
    '/hesap': { ssr: false }, // hesap özeti
    '/hesap/**': { ssr: false }, // hesap sayfaları kullanıcıya özel
    '/siparislerim': { ssr: false }, // eski adres, /hesap/siparislerim'e yönlendirir
    '/giris': { ssr: false }, // oturum durumu yalnızca tarayıcıda bilinir
    '/kayit': { ssr: false }, // oturum durumu yalnızca tarayıcıda bilinir
    '/admin/**': { ssr: false } // yönetici aracı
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
