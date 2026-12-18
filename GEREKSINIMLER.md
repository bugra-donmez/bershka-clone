# Dönem Projesi Gereksinimleri (Web Programlama)

Kaynak: öğretim üyesinin "Dönem Projesi: E-Ticaret Sitesi Ön Yüz Klonu" gereksinim belgesi (7 sayfa). Bu dosya belgenin madde madde listesidir. Her maddenin bir numarası vardır ve denetim raporları bu numaralarla yazılır. Belge ile bu dosya çelişirse belge geçerlidir.

Durum işaretleri (denetimde kullanılır): Tamam, Kısmen, Eksik, Bilinmiyor (kanıt yoksa).

Genel kural: Alt sınırlardan biri karşılanmazsa ilgili değerlendirme kriterinden tam puan alınamaz. Temiz `npm install` sonrası proje çalışmazsa not en fazla 50 olur.

## 1. Kapsam (K)

- K1: Hedef site öğretim üyesinden onay aldı.
- K2: Site en az 15 sayfaya karşılık gelecek kadar zengin (basit veya katalogsuz site onaylanmaz).
- K3: Hedef sitenin kullanıcıya açılan TÜM sayfaları ve pencereleri yapılmış (sayfalar, modal pencereler, çekmece/drawer paneller, açılır menüler). Yalnızca ana sayfa yetmez.
- K4: Kapsam şunları içerir: ana sayfa, listeleme, arama, ürün detay, sepet, ödeme adımları, giriş/kayıt, hesap sayfaları, kampanya/marka/mağaza sayfaları, bilgilendirme sayfaları, hata sayfaları; ayrıca mini sepet, filtre paneli, adres ekleme penceresi, giriş modalı.
- K5: Yerleşim, renk, tipografi, boşluk, bileşen davranışı ve duyarlılık (responsive) hedef siteye mümkün olduğunca birebir benziyor.
- K6: Gerçek ödeme, gerçek kargo, gerçek stok entegrasyonu yok; bu adımlar simüle ediliyor.
- K7: Hedef sitenin logosu, ürün fotoğrafları ve metinleri doğrudan kopyalanmamış. Yer tutucu görsel, lisanssız kullanımı serbest görsel veya yapay zekayla üretilmiş örnek görsel ve örnek ürün verisi kullanılıyor.
- K8: Hedef sitenin gerçek API'lerine otomatik istek (scraping) atılmıyor.
- K9: Proje yalnızca eğitim amaçlı; yayımlanmıyor, ticari kullanılmıyor.

## 2. Teknoloji (T)

- T1: Tüm bileşenler `<script setup lang="ts">` ile yazılmış. Options API kullanılmıyor.
- T2: Nuxt 3: dosya tabanlı rotalar (`pages/`), layout'lar, auto-import, `routeRules` ile sayfa bazlı render modu.
- T3: TypeScript `strict: true`.
- T4: Açık `any` kullanımı yok.
- T5: Tipler merkezi `types/` klasöründe.
- T6: Pinia ile sepet, kimlik doğrulama, favoriler, katalog ve arayüz durumu store'ları.
- T7: Vue Router (Nuxt üzerinden): dinamik/iç içe rotalar, route middleware, navigasyon korumaları, sayfa geçişleri.
- T8: Sayfa türüne göre SSR, prerender (`nuxt generate`) ve CSR dağılımı.
- T9: Express ile yerel JSON API. Veri kaynağı yerel `.json` dosyaları. `json-server` gibi hazır araçlar kullanılmıyor.
- T10: Firebase Authentication + Cloud Firestore.
- T11: Atomic Design: atoms / molecules / organisms / templates / pages katmanları.
- T12: Uçtan uca tip güvenliği: API yanıtları, store'lar, bileşen prop'ları tipli.
- T13: Mantık composable'larla arayüzden ayrılmış (Composition API).

## 3. Asgari sayısal gereksinimler (S)

- S1: Sayfa (`pages/`) en az 15. Her biri ayrı `.vue`. Dinamik rota dosyaları (`[id].vue`, `[slug].vue`) birer sayfa sayılır.
- S2: Template/Layout en az 4 (örn. default header+footer, auth sade, checkout adım göstergeli, account yan menülü).
- S3: Atom bileşeni en az 15 (Button, Input, Badge, Icon, Rating, Price, Checkbox, Tag, Spinner vb.).
- S4: Molecule bileşeni en az 12 (SearchBar, ProductPrice, QuantitySelector, FormField, Breadcrumb, CartItem vb.).
- S5: Organism bileşeni en az 8 (Header, Footer, ProductCard grid, FilterSidebar, MiniCart, HeroCarousel, CheckoutSummary vb.).
- S6: Pinia store en az 5. En az: auth, cart, favorites, catalog (ürün/kategori), ui (modal/drawer/toast).
- S7: Composable en az 6 (useAuth, useCart, useProducts, useDebounce, useFormValidation, useToast vb.).
- S8: Route middleware en az 3 (auth giriş şart, guest girişliyse yönlendir, cart-not-empty vb.).
- S9: Dinamik / iç içe rota en az 4 (ürün detay, kategori, marka/mağaza, hesap alt sayfaları nested).
- S10: Express endpoint en az 12 (ürün listesi/detay, kategori, marka, kampanya, banner, arama, öneri vb. GET uçları). En az 2 uç filtre/sıralama/sayfalama parametresi destekliyor.
- S11: Firebase koleksiyonu en az 4 (users, carts, orders, favorites, addresses, reviews vb.).
- S12: Render modu dağılımı: SSR en az 6, SSG en az 4, CSR en az 2. Seçimler README'de gerekçelendirilmiş.
- S13: TypeScript tip/arayüz en az 12 (Product, Category, CartItem, Order, User, Address, ApiResponse vb.).
- S14: Responsive kırılım 3: mobil, tablet, masaüstü düzenleri hedef siteyle uyumlu çalışıyor.
- S15: Form doğrulaması en az 4 formda: giriş, kayıt, adres, ödeme. İstemci taraflı doğrulama ve hata mesajları.
- S16: Git commit geçmişi en az 50, düzenli ve anlamlı mesajlı.

## 4. Atomic Design katman kuralları (AD)

- AD1: Atom: tek sorumlu, başka bileşene bağımlı olmayan en küçük parça. Store veya API çağrısı içermez.
- AD2: Molecule: birkaç atomun birleşimi. Yalnızca prop/emit ile çalışır. Store'a doğrudan erişmez.
- AD3: Organism: bağımsız arayüz bölümü. Gerekirse composable veya store kullanabilir.
- AD4: Template: sayfa iskeleti (Nuxt `layouts/`). Veri içermez, yalnızca yerleşim ve slot sağlar.
- AD5: Page: rotaya karşılık gelir. Veriyi `useAsyncData` / `useFetch` ile çeker ve organism'leri bir araya getirir.
- AD6: Bağımlılık yönü yalnızca yukarı doğru: atom molecule'ü, molecule organism'i içe aktaramaz.

## 5. Önerilen klasör yapısı (F)

- F1: `components/atoms`, `components/molecules`, `components/organisms`.
- F2: `layouts/` (template'ler), `pages/`, `stores/` (auth.ts, cart.ts, favorites.ts, catalog.ts, ui.ts), `composables/`, `middleware/`, `types/`, `utils/`.
- F3: `plugins/firebase.client.ts`.
- F4: `server-api/` (Express uygulaması + `data/*.json`).
- F5: `nuxt.config.ts` (routeRules, runtimeConfig), `AGENTS.md`, `AI-LOG.md`, `README.md`.

## 6. Render stratejisi (R)

- R1: Her sayfa için render modu bilinçli seçilmiş ve `nuxt.config.ts` içinde `routeRules` ile tanımlı.
- R2: Örnek dağılım: SSR = ana sayfa, kategori listeleme, ürün detay, arama sonuçları, marka/mağaza, kampanya. SSG/prerender = hakkımızda, SSS, iletişim, gizlilik, iade koşulları, kullanım koşulları. CSR (`ssr: false`) = sepet, ödeme adımları, hesabım, siparişlerim, favoriler. Farklı seçimler README'de gerekçelendirilir.
- R3: Tüm herkese açık sayfalarda `useSeoMeta` / `useHead` ile başlık, açıklama ve Open Graph etiketleri var.
- R4: SSR sayfalarında hidrasyon uyuşmazlığı hatası yok, tarayıcı konsolu temiz.
- R5: Veri çeken tüm sayfalarda yükleme (skeleton/spinner), hata ve boş durum ekranları var.
- R6: `nuxt build` ve `nuxt generate` hatasız tamamlanıyor.

## 7. Veri katmanı (V)

- V1: Express sunucusu öğrenci tarafından yazılmış (örn. port 3001). Katalog verisi: ürünler, kategoriler, markalar, kampanyalar, bannerlar, arama önerileri.
- V2: Express filtreleme, sıralama, sayfalama ve arama parametrelerini destekliyor.
- V3: Express tutarlı hata kodları döndürüyor.
- V4: Express CORS ayarlı.
- V5: Express yanıtları tipli.
- V6: Örnek veri: en az 100 ürün, 10 kategori, 8 marka (yapay zekayla üretilebilir).
- V7: Firebase: kullanıcıya özel veri (profil, sepet, favoriler, adresler, siparişler, yorumlar). Authentication e-posta/şifre (Google girişi isteğe bağlı) ve Cloud Firestore.
- V8: Firestore güvenlik kuralları: kullanıcı yalnızca kendi verisine erişir.
- V9: İstemci tarafı Firebase eklentisi (`*.client.ts`).
- V10: Örnek veri: en az 1 test kullanıcısı ve örnek sipariş.
- V11: API anahtarları ve Firebase yapılandırması `.env` / `runtimeConfig` üzerinden okunuyor. Repoya ve yapay zeka ajanının bağlamına gizli anahtar konmuyor. `.env.example` sağlanmış.
- V12: Proje tek veya iki komutla ayağa kalkıyor (örn. `npm run api` ve `npm run dev`).

## 8. Zorunlu sayfa ve pencere listesi (P)

Hedef sitede bunların dışında kalan her sayfa da yapılmalı (P33).

Alışveriş:
- P1: Ana sayfa
- P2: Kategori listeleme (filtre, sıralama, sayfalama)
- P3: Arama sonuçları
- P4: Ürün detay (galeri, varyant, yorumlar, benzer ürünler)
- P5: Marka / mağaza sayfası
- P6: Kampanya / indirim sayfası

Satın alma:
- P7: Sepet
- P8: Ödeme (adres, kargo, ödeme çok adımlı)
- P9: Sipariş onayı

Kimlik:
- P10: Giriş
- P11: Kayıt
- P12: Şifre sıfırlama

Hesap:
- P13: Profilim
- P14: Siparişlerim (liste + detay)
- P15: Adreslerim
- P16: Favorilerim
- P17: Yorumlarım / değerlendirmelerim

Bilgilendirme (statik):
- P18: Hakkımızda
- P19: SSS / Yardım
- P20: İletişim
- P21: Gizlilik politikası
- P22: İade ve değişim koşulları
- P23: Kullanım koşulları

Sistem:
- P24: 404 sayfası
- P25: Genel hata sayfası

Modal / çekmece:
- P26: Mini sepet çekmecesi
- P27: Mobil menü
- P28: Filtre paneli (mobil)
- P29: Adres ekle/düzenle penceresi
- P30: Giriş modalı
- P31: Hızlı ürün önizleme
- P32: Bildirim (toast)

- P33: Hedef sitedeki yukarıdakiler dışında kalan diğer tüm sayfa ve pencereler.

## 9. Yapay zeka kullanım kuralları (Y)

- Y1: Repo kökünde `AGENTS.md` (veya `CLAUDE.md`, `.cursorrules`) var. İçinde teknoloji yığını, Atomic Design kuralları, isimlendirme, TypeScript kuralları ve "yapılmaması gerekenler" yazılı.
- Y2: `AI-LOG.md` var: kullanılan araçlar, önemli istemler (prompt), üretilen çıktının kısa değerlendirmesi, elle yapılan düzeltmeler. En az 10 anlamlı kayıt.
- Y3: Büyük özellikler (örn. ödeme akışı) için önce plan yazdırılıp gözden geçirilmesi önerilir.
- Y4: Ajanın ürettiği kod çalıştırılıp test edilmeden commit edilmez. Hatalı veya uydurma API/paket kullanımları öğrenci tarafından yakalanıp düzeltilir.
- Y5: API anahtarları, Firebase gizli bilgileri ve kişisel veriler ajana verilmez.
- Y6: Küçük ve sık commit. Tek seferde devasa commit kabul edilmez.
- Y7: Sözlü savunma: öğrenci herhangi bir bileşeni, store'u, rotayı veya API ucunu açıklayabilir ve canlı küçük bir değişiklik yapabilir.
- Y8: Yapay zeka kullanımı ihlal değildir, kullanımın gizlenmesi ihlaldir.

## 10. Teslim edilecekler (D)

- D1: Git deposu bağlantısı (GitHub/GitLab). Depo öğretim üyesine erişime açık.
- D2: `README.md`: hedef sitenin adı ve seçim gerekçesi, kurulum ve çalıştırma adımları, klasör yapısı, sayfa-render modu tablosu, kullanılan tüm sayfaların listesi, bilinen eksikler.
- D3: `AGENTS.md` (veya `CLAUDE.md`) ve `AI-LOG.md`.
- D4: `.env.example` ve örnek JSON veri dosyaları (proje başkası tarafından çalıştırılabilsin).
- D5: Demo videosu (3-5 dakika): hedef site ile projenin yan yana karşılaştırması ve ana akışlar (arama, ürün, sepet, ödeme, sipariş).
- D6: Kısa rapor (en çok 2 sayfa): karşılaşılan zorluklar, yapay zekanın katkısı ve yetersiz kaldığı noktalar.
- D7: Temiz bir kurulumdan sonra (`npm install`) proje çalışıyor.
- D8: Başka öğrencinin veya hazır şablonun kodu izinsiz kopyalanmamış.

## 11. Değerlendirme ölçütleri (puan)

- Mimari ve Atomic Design: 20 (katman ayrımı, bileşen yeniden kullanımı, klasör düzeni, asgari bileşen sayıları)
- Nuxt, Router, Pinia, SSR/SSG kullanımı: 20 (doğru render modu, middleware, dinamik rotalar, store tasarımı, SEO etiketleri)
- Hedef siteye benzerlik ve kapsam: 20 (tüm sayfa ve pencerelerin varlığı, görsel/işlevsel doğruluk, responsive)
- Veri katmanı: 15 (Express API kalitesi, Firebase Auth/Firestore, hata ve yükleme durumları)
- TypeScript ve kod kalitesi: 10 (strict mod, tip kapsamı, okunabilirlik, tutarlı isimlendirme, temiz konsol)
- Yapay zeka kullanımı ve savunma: 10 (AGENTS.md, AI-LOG.md kalitesi, sözlü savunmada hakimiyet)
- Dokümantasyon ve teslim: 5 (README, demo videosu, kolay kurulum, commit geçmişi)
- Bonus (en çok +10): birim testleri (Vitest), Lighthouse performans 80 ve üzeri, erişilebilirlik iyileştirmeleri, canlı yayın (deploy), çoklu dil (i18n), karanlık tema.

## 12. Teslim öncesi kontrol listesi (belgenin ekinden)

- [ ] Hedef site öğretim üyesi tarafından onaylandı.
- [ ] `pages/` altında en az 15 sayfa ve hedef sitenin tüm sayfaları var.
- [ ] En az 4 layout/template tanımlı.
- [ ] En az 15 atom, 12 molecule, 8 organism bileşeni var; bağımlılık yönü doğru.
- [ ] En az 5 Pinia store ve 6 composable var.
- [ ] En az 3 route middleware ve 4 dinamik/iç içe rota var.
- [ ] `routeRules` ile SSR (6), SSG (4) ve CSR (2) dağılımı yapıldı.
- [ ] `nuxt build` ve `nuxt generate` hatasız çalışıyor; konsolda hidrasyon hatası yok.
- [ ] TypeScript strict açık; kodda açık `any` yok.
- [ ] Express API en az 12 uç içeriyor; filtre/sıralama/sayfalama çalışıyor.
- [ ] Firebase Auth ve Firestore (en az 4 koleksiyon) çalışıyor; güvenlik kuralları tanımlı.
- [ ] Modal ve çekmeceler (mini sepet, filtre paneli, adres penceresi vb.) çalışıyor.
- [ ] Mobil, tablet ve masaüstü görünümleri kontrol edildi.
- [ ] Gizli anahtarlar repoda yok; `.env.example` mevcut.
- [ ] `AGENTS.md` ve `AI-LOG.md` dolduruldu.
- [ ] README, demo videosu ve kısa rapor hazır.
- [ ] En az 50 anlamlı commit var.
- [ ] Projenin her bölümünü açıklayabiliyorum (savunmaya hazırım).
