> Bu belge projenin ilk denetim anıdır (Faz 0). Sonraki fazlarda eksiklerin çoğu giderildi; güncel durum için README.md ve AI-LOG.md'ye bakın.

# Denetim Raporu

Tarih: 2026-12-18. Dal: `atomic-design`. Kaynak: `GEREKSINIMLER.md`. Salt okunur denetim, kod değiştirilmedi. `.env` ve `.env.example` okuma izni olmadığından içerikleri incelenmedi (dosyaların varlığı `ls` ile görüldü).

Genel ölçümler:
- `git log --oneline` commit sayısı: **17** (gerekli 50).
- `npx nuxi typecheck`: hata çıktısı yok, çıkış kodu 0 (yalnızca npm sürüm bildirimi yazdı).
- `.nuxt/tsconfig.app.json` satır 138: `"strict": true` (Nuxt varsayılanı; `nuxt.config.ts` içinde açıkça yazılı değil).
- `package.json`: `nuxt ^4.6.4`, `app/` dizin yapısı (Nuxt 4). CLAUDE.md "Nuxt 3" diyor.
- Bileşen klasörleri: `app/components` altında **alt klasör yok**, 30 bileşen düz duruyor. Atomic Design Faz 1 henüz yapılmadı (CLAUDE.md ilerleme listesi işaretsiz).
- Sayfa dosyaları (21): `admin/tohumla`, `erkek/index`, `erkek/[kategori]`, `favoriler`, `giris`, `hesap` (üst sayfa), `hesap/index`, `hesap/bakiye`, `hesap/bilgilerim`, `hesap/iadeler`, `hesap/siparislerim`, `index`, `kadin/index`, `kadin/[kategori]`, `kayit`, `odeme`, `sepet`, `siparis-alindi/[id]`, `siparislerim`, `urun/[id]`, `urunler`.

## 1. Kapsam (K)

| Madde | Durum | Kanıt |
|---|---|---|
| K1 | Bilinmiyor (elle) | Repoda hoca onayı kaydı yok. |
| K2 | Kısmen | 21 `.vue` sayfa dosyası var (1 admin aracı, `siparislerim.vue` ile `hesap/siparislerim.vue` çift), ama katalog yalnızca 2 ürün (`app/utils/tohum-veri.ts`, 2 `id:`). Katalogsuza yakın. |
| K3 | Kısmen | Giriş paneli, arama, menü, sepete eklendi paneli, filtre (`FilterSidebar`), mağaza (`StoreFinder`) var. CLAUDE.md yol haritası 6: COMBO WINS bannerı, BERSHKA MUSIC, MMBRS, YARDIM sayfaları eksik. |
| K4 | Kısmen | Var: ana sayfa, listeleme, arama (`SearchOverlay`), ürün detay, sepet, ödeme, giriş/kayıt, hesap, mini sepet (`CartAddedPanel`), filtre, adres formu (`CheckoutAddress`). Yok: kampanya, marka, bilgilendirme sayfaları, 404/hata sayfası (`app/error.vue` yok). |
| K5 | Kısmen | Tasarım Bershka'ya yaklaştırılıyor (CLAUDE.md yol haritası 5 "kalan"). `app/` altında `@media` sayısı 0: duyarlılık yok (CLAUDE.md'de kapsam dışı). |
| K6 | Tamam | CLAUDE.md "gerçek ödeme alınmaz"; `CheckoutCardForm` yalnızca doğrulama yapar; stok Firestore transaction ile simüle. |
| K7 | Kısmen | Görseller placehold.co (CLAUDE.md, README). Logo/metinlerin kopyalanmadığı dosya bazında doğrulanmadı. |
| K8 | Tamam | `useFetch`/`$fetch` çağrılarının tamamı yalnızca `/api/urunler` ve `/api/urunler/[id]` (9 çağrı, hepsi dahili). |
| K9 | Tamam | `README.md` "Yasal not": eğitim amaçlı, yayınlanamaz, ticari kullanılamaz. |

## 2. Teknoloji (T)

| Madde | Durum | Kanıt |
|---|---|---|
| T1 | Tamam | `defineComponent` / `export default {` araması: 0 sonuç. `<script setup>` olmayan 4 dosya (`app.vue`, `layouts/odeme.vue`, `erkek/index.vue`, `kadin/index.vue`) script bloğu hiç içermiyor, yalnızca şablon. Diğer tüm `.vue` dosyaları `lang="ts"`. |
| T2 | Kısmen | `pages/`, `layouts/` (2), auto-import kullanılıyor. `nuxt.config.ts` içinde **`routeRules` yok**. |
| T3 | Tamam | `.nuxt/tsconfig.app.json:138` `"strict": true`; `npx nuxi typecheck` hatasız, çıkış 0. Açıkça yazılmamış, Nuxt varsayılanı. |
| T4 | Eksik | Açık `any`: **17** yer (app 15, server 2), hepsi `catch (e: any)`: `AccountPanel.vue` 58, 89, 109; `CheckoutAddress.vue` 80; `CheckoutReview.vue` 98; `pages/admin/tohumla.vue` 26; `pages/giris.vue` 21; `pages/hesap/bilgilerim.vue` 72, 85, 108; `pages/kayit.vue` 26; `stores/kullanici.ts` 45, 55, 66, 75; `server/api/urunler.get.ts` 4; `server/api/urunler/[id].get.ts` 11. |
| T5 | Kısmen | `app/types/` var ama yalnızca 2 dosya: `urun.ts` (5 tip), `filtre.ts` (1 tip). Store tipleri (`KayitliAdres`, `OdemeTuru`) store dosyalarında, merkezi değil. |
| T6 | Kısmen | Pinia: `kullanici` (auth), `sepet`, `favori`, `arayuz` (ui) var. **Katalog store'u yok**; ürünler her yerde `useFetch` ile çekiliyor. |
| T7 | Kısmen | Dinamik rotalar var. Route middleware: `app/middleware` klasörü yok. Yalnızca 2 `definePageMeta` (layout). Sayfa geçişi ayarı yok. Giriş koruması `composables/giris-gerekli.ts` ile. |
| T8 | Eksik | `routeRules` ve `ssr: false` tanımı yok (`nuxt.config.ts`). Tüm sayfalar varsayılan SSR. |
| T9 | Eksik | Express yok (`package.json` bağımlılıklarında `express` yok). Yerine Nuxt Nitro `server/api` ve Firestore. Veri `.json` değil. |
| T10 | Tamam | `firebase ^13.2.0`, `plugins/firebase.client.ts`, `firestore.rules`, `stores/kullanici.ts` (Auth). |
| T11 | Eksik | `atoms/molecules/organisms/templates` klasörleri yok, 30 bileşen düz (Faz 1 yapılmadı). |
| T12 | Kısmen | `useFetch<Urun[]>` tipli, typecheck temiz. 15 açık `any` (T4), `server/` yanıtları tip bildirmiyor. |
| T13 | Kısmen | `app/composables`: 3 dosya (`giris-gerekli`, `odeme-toplam`, `sepete-ekle`). Mantığın çoğu store ve `utils/` içinde. |

## 3. Sayısal gereksinimler (S)

| Madde | Durum | Kanıt |
|---|---|---|
| S1 | Tamam | 21 sayfa dosyası (gerekli 15). Dosyalar yukarıda listelendi. |
| S2 | Eksik | Layout: **2**, gerekli 4: `default.vue`, `odeme.vue`. |
| S3 | Eksik | Atom: **0** klasörlü, gerekli 15. Atom adayı düz dosyalar: `IkonNokta.vue` (11 satır), yaklaşık `CaptchaKutu.vue`. `BaseButton/BaseInput/BaseCheckbox/BaseBadge` yok. |
| S4 | Eksik | Molekül: **0** klasörlü, gerekli 12. Aday: `FormAlan.vue`, `FormSecim.vue`, `StockBalloon.vue`, `QrSahte.vue`. |
| S5 | Kısmen | Organizma klasörü yok. Organizma niteliğinde düz dosya: `AppHeader`, `AppFooter`, `AccountPanel`, `SearchOverlay`, `MenuPanel`, `CartAddedPanel`, `FilterSidebar`, `HeroBanner`, `ProductCard`, `ProductSlider`, `CheckoutSummary` vb. (~15). Klasörlü sayı 0. |
| S6 | Kısmen | Store: **8** (`adres, arayuz, favori, kullanici, odeme, profil, sepet, siparis`), gerekli 5 sayı olarak geçiyor. Zorunlu `catalog` store'u yok. |
| S7 | Eksik | Composable: **3** (`giris-gerekli`, `odeme-toplam`, `sepete-ekle`), gerekli 6. |
| S8 | Eksik | Route middleware: **0**, gerekli 3. |
| S9 | Tamam | Dinamik/iç içe rota: `erkek/[kategori]`, `kadin/[kategori]`, `urun/[id]`, `siparis-alindi/[id]`, `hesap.vue` + `hesap/*` (5 alt sayfa, iç içe). 5+ var. |
| S10 | Eksik | Express endpoint 0. Nitro uçları: **2** (`/api/urunler`, `/api/urunler/[id]`), gerekli 12. Filtre/sıralama/sayfalama parametresi yok (`urunler.get.ts` yalnızca `urunleriOku`). |
| S11 | Tamam | Firestore koleksiyonu: **6** (`sepetler, favoriler, adresler, profiller, siparisler, urunler`), `firestore.rules`. |
| S12 | Eksik | `routeRules` yok: SSR/SSG/CSR dağılımı tanımlı değil, README'de gerekçe yok. |
| S13 | Eksik | `export interface/type` sayısı `app/types`: 6 (5 + 1). Store dosyalarındaki tipler dahil edilmedi. Gerekli 12. |
| S14 | Eksik | `@media` sayısı 0; mobil/tablet düzeni yok (CLAUDE.md'de kapsam dışı). |
| S15 | Kısmen | Doğrulama var: giriş/kayıt (`AccountPanel.vue` satır 50-73: e-posta, şifre uzunluğu), adres (`CheckoutAddress.vue` `hatalar`), ödeme kartı (`CheckoutCardForm.vue` 35-43). 4 form kapsanıyor ama `useFormValidation` yok, mantık bileşen içinde. Tamam sayılabilir, elle doğrulama gerekir. |
| S16 | Eksik | `git log --oneline | wc -l` = **17**, gerekli 50. |

## 4. Atomic Design kuralları (AD)

Klasör ayrımı henüz olmadığı için sınıflandırma CLAUDE.md kurallarına göre dosya içeriğinden yapıldı.

| Madde | Durum | Kanıt |
|---|---|---|
| AD1 | Kısmen | Atom adayları (`IkonNokta`, `CaptchaKutu`) store/`useFetch` içermiyor, ihlal yok. Ama gerçek atom klasörü yok. |
| AD2 | Kısmen | Molekül adayları (`FormAlan`, `FormSecim`, `StockBalloon`, `QrSahte`) store/useFetch/`useRoute` kullanmıyor. İhlal yok. Klasör yok. |
| AD3 | Tamam | Organizma adayları store/composable kullanıyor (örn. `DeletedToast`: arayuz, favori, sepet store'ları). İzinli. |
| AD4 | Kısmen | `layouts/default.vue` `useFavoriStore`, `useArayuzStore`, `useRoute` kullanıyor, yani şablon veri/durum içeriyor. `odeme.vue` script'siz. `KategoriSayfasi.vue` ve `CinsiyetAnaSayfa.vue` şablon olacak ama `components/` altında düz ve `KategoriSayfasi` kendi içinde `useFetch` yapıyor (`KategoriSayfasi.vue:9`). Ek olarak `CartAddedPanel`, `SearchOverlay` da `useFetch` yapıyor. |
| AD5 | Kısmen | Sayfalarda `useFetch`: `favoriler`, `index`, `sepet`, `urun/[id]`, `urunler`. Kategori sayfaları `KategoriSayfasi` içinden çekiyor, yani veri sayfada değil bileşende. |
| AD6 | Tamam | Alt katman üst katmanı çağırıyor mu: atom/molekül adaylarında başka bileşen etiketi (`<Büyük harfli>`) yok, `Transition` dışında. İhlal bulunamadı. (Klasör yokken yön kuralı fiilen sınanamıyor.) |

İhlal listesi: `layouts/default.vue` (store), `KategoriSayfasi.vue:9`, `CartAddedPanel.vue:9`, `SearchOverlay.vue:9` (`useFetch` bileşen içinde; organizma için izinli, şablon için ihlal).

## 5. Klasör yapısı (F)

| Madde | Durum | Kanıt |
|---|---|---|
| F1 | Eksik | `app/components/atoms`, `molecules`, `organisms` yok. |
| F2 | Kısmen | Var: `layouts`, `pages`, `stores`, `composables`, `types`, `utils`. Yok: `middleware`. Store adları Türkçe (`kullanici`, `sepet`, `favori`, `arayuz`), önerilen `auth/cart/favorites/catalog/ui` değil; `catalog` yok. |
| F3 | Tamam | `app/plugins/firebase.client.ts`. |
| F4 | Eksik | `server-api/` yok. Yerine `server/api`, `server/utils/firestore.ts`. |
| F5 | Kısmen | `nuxt.config.ts` var, `runtimeConfig.public` Firebase anahtarları var, `routeRules` yok. `AGENTS.md` yok (CLAUDE.md var), `AI-LOG.md` yok, `README.md` var. |

## 6. Render stratejisi (R)

| Madde | Durum | Kanıt |
|---|---|---|
| R1 | Eksik | `nuxt.config.ts` içinde `routeRules` yok. |
| R2 | Eksik | SSR/SSG/CSR ayrımı yok. Sepet, hesap, ödeme, favoriler `ssr: false` değil. Bilgilendirme sayfaları yok. |
| R3 | Eksik | `useSeoMeta`/`useHead` kullanan dosya: **0** (`app/` genelinde). Yalnızca `app.head.link` fontlar. |
| R4 | Bilinmiyor | Tarayıcı konsolu denetlenmedi (dev sunucu çalıştırılmadı). |
| R5 | Kısmen | `pending`, `status ===`, "yükleniyor/bulunamadı" eşleşmesi olan 11 sayfa dosyası (çoğunda 1 eşleşme). Veri çeken 5 sayfada `useFetch` yalnızca `data` alınıyor (`pending`/`error` kullanılmıyor), yani yükleme/hata ekranı yok. Boş durum ekranları (sepet, favoriler vb.) kısmen var, tam doğrulanmadı. |
| R6 | Bilinmiyor | `nuxt build` / `nuxt generate` çalıştırılmadı (kural gereği). `generate` Nitro API + Firestore ile sorunlu olabilir. |

## 7. Veri katmanı (V)

| Madde | Durum | Kanıt |
|---|---|---|
| V1 | Eksik | Express yok. Nitro `server/api/urunler.get.ts`, `server/api/urunler/[id].get.ts`. Yalnızca ürün; kategori/marka/kampanya/banner/öneri uçları yok. |
| V2 | Eksik | `urunler.get.ts` parametre okumuyor; filtre/sıralama istemcide (`FilterSidebar`). |
| V3 | Kısmen | Hata `createError({ statusCode: 500, ... })` var (`urunler.get.ts:5`); 404 durumu `[id].get.ts` içinde doğrulanmadı. |
| V4 | Eksik | CORS ayarı yok (aynı kaynak, Express yok). |
| V5 | Kısmen | İstemcide `useFetch<Urun[]>` tipli. Sunucu işleyicilerinde dönüş tipi bildirimi yok. |
| V6 | Eksik | 2 ürün (`tohum-veri.ts`), gerekli 100. Kategori ve marka koleksiyonu yok. |
| V7 | Kısmen | Auth e-posta/şifre + Firestore: profil, sepet, favoriler, adres, sipariş var. Yorumlar yok. |
| V8 | Tamam | `firestore.rules`: `sepetler/favoriler/adresler/profiller` yalnızca `request.auth.uid == uid`; `siparisler` `kullaniciId` ile sınırlı, silme kapalı; `urunler` yazma yönetici/yalnızca `stok`. Not: admin uid kural dosyasında düz yazılı. |
| V9 | Tamam | `app/plugins/firebase.client.ts`. |
| V10 | Eksik | Repoda test kullanıcısı veya örnek sipariş verisi yok (`tohum-veri.ts` yalnızca ürün). |
| V11 | Kısmen | `runtimeConfig.public.firebase*` var, `.env` `.gitignore`'da? (`.gitignore` ilk 20 satırında `.env` görülmedi, tam kontrol edilmedi), `.env.example` dosyası var (içeriği okunamadı). `.env` repoda izlenmiyor görünüyor (`git status` yalnızca `GEREKSINIMLER.md` gösteriyor). |
| V12 | Kısmen | `package.json` betikleri: `dev`, `build`, `generate`, `preview`. Tek komut (`npm run dev`) yeterli, ama `npm run api` yok (Express yok). |

## 8. Sayfa ve pencereler (P)

| Madde | Durum | Kanıt |
|---|---|---|
| P1 | Tamam | `pages/index.vue`, `kadin/index.vue`, `erkek/index.vue`. |
| P2 | Tamam | `kadin/[kategori].vue`, `erkek/[kategori].vue`, `KategoriSayfasi.vue`, `FilterSidebar.vue`, `urunler.vue`; sonsuz kaydırma (sayfalama yerine). |
| P3 | Kısmen | `SearchOverlay.vue` katman olarak var; ayrı arama sonuçları sayfası yok. |
| P4 | Kısmen | `urun/[id].vue`: galeri, beden, stok, bilgi panelleri. Yorumlar yok. Benzer ürünler (`RecommendStrip`/`ProductSlider`) kısmen. |
| P5 | Eksik | Marka/mağaza sayfası yok (`StoreFinder.vue` yalnızca mağaza penceresi). |
| P6 | Eksik | Kampanya sayfası yok (COMBO WINS bannerı yol haritasında). |
| P7 | Tamam | `pages/sepet.vue`. |
| P8 | Tamam | `pages/odeme.vue`, `CheckoutDelivery/Address/Payment/CardForm/Review/Summary`. |
| P9 | Tamam | `pages/siparis-alindi/[id].vue`. |
| P10 | Tamam | `pages/giris.vue`, `AccountPanel.vue`. |
| P11 | Tamam | `pages/kayit.vue`, `AccountPanel.vue`. |
| P12 | Tamam | Parola sıfırlama `AccountPanel.vue` içinde (CLAUDE.md "parola sıfırlama"; ayrı sayfa değil). |
| P13 | Tamam | `hesap/bilgilerim.vue`, `hesap/index.vue`. |
| P14 | Kısmen | `hesap/siparislerim.vue` liste; detay `siparis-alindi/[id].vue`. Çift: kök `siparislerim.vue`. |
| P15 | Kısmen | Ayrı "Adreslerim" sayfası yok; adres `CheckoutAddress` içinde, `stores/adres.ts` kayıtlı adres tutuyor. |
| P16 | Tamam | `pages/favoriler.vue`. |
| P17 | Eksik | Yorum/değerlendirme sayfası ve koleksiyonu yok. |
| P18 | Eksik | Hakkımızda sayfası yok. |
| P19 | Eksik | SSS/Yardım yok (YARDIM yol haritasında). |
| P20 | Eksik | İletişim yok. |
| P21 | Eksik | Gizlilik yok. |
| P22 | Eksik | İade ve değişim koşulları sayfası yok (`hesap/iadeler.vue` iade listesi, koşul sayfası değil). |
| P23 | Eksik | Kullanım koşulları yok. |
| P24 | Eksik | 404 sayfası yok (`[...slug].vue` ve `error.vue` yok; `app/app.vue` var). |
| P25 | Eksik | Genel hata sayfası (`error.vue`) yok. |
| P26 | Tamam | `CartAddedPanel.vue` (sepete eklendi paneli). Tam mini sepet çekmecesi olup olmadığı doğrulanmadı. |
| P27 | Kısmen | `MenuPanel.vue` var; mobil menü ayrı yok (mobil uyum yok). |
| P28 | Eksik | Mobil filtre paneli yok (`FilterSidebar` masaüstü). |
| P29 | Kısmen | Adres ekleme `CheckoutAddress.vue` içinde form; modal olarak doğrulanmadı. |
| P30 | Tamam | `AccountPanel.vue` (giriş paneli, `SidePanel`). |
| P31 | Eksik | Hızlı ürün önizleme bileşeni yok. |
| P32 | Tamam | `DeletedToast.vue`, `layouts/default.vue` içinde toast. |
| P33 | Kısmen | Hedef sitenin kalan sayfaları: bakiye, QR, mağaza var; BERSHKA MUSIC, MMBRS, COMBO WINS eksik (CLAUDE.md yol haritası 6). |

## 9. Yapay zeka kuralları (Y)

| Madde | Durum | Kanıt |
|---|---|---|
| Y1 | Tamam | `CLAUDE.md` var: yığın, Atomic Design kuralları, isimlendirme, kod kuralları, git kuralları. TypeScript kuralı ve "yapılmaması gerekenler" kısmi (çalışma kuralları). |
| Y2 | Eksik | `AI-LOG.md` yok. |
| Y3 | Bilinmiyor | Plan dokümanı yok; CLAUDE.md "büyük değişiklik öncesi açıkla" diyor. Uygulama kanıtı yok. |
| Y4 | Bilinmiyor | Test kanıtı yok (testler yok); commit mesajlarında "Adım" numaraları var. |
| Y5 | Kısmen | CLAUDE.md kural 4-5: `.env` okunmaz, kişisel veri yok. Bu denetimde `.env.example` okuma izni kapalıydı. `firestore.rules` içinde admin uid düz yazılı. |
| Y6 | Kısmen | 17 commit; mesajlar anlamlı ama bazıları çok kapsamlı ("Adım 1-4"). |
| Y7 | Bilinmiyor (elle) | Sözlü savunma. |
| Y8 | Kısmen | README "Geliştirme süreci" bölümü yapay zeka kullanımını açıkça yazıyor; `AI-LOG.md` yok. |

## 10. Teslim (D)

| Madde | Durum | Kanıt |
|---|---|---|
| D1 | Bilinmiyor (elle) | Uzak depo/erişim kontrol edilmedi (CLAUDE.md yol haritası 7 "GitHub deposu" kalan). |
| D2 | Kısmen | `README.md`: kurulum, çalıştırma, yığın, özellikler var. Eksik: hedef site seçim gerekçesi, klasör yapısı, sayfa-render tablosu, sayfa listesi, bilinen eksikler. "Ürünler şu an dosyadan sunulur" cümlesi güncel değil (ürünler Firestore'da). |
| D3 | Kısmen | `CLAUDE.md` var, `AI-LOG.md` yok. |
| D4 | Kısmen | `.env.example` var. Örnek JSON veri dosyası yok; örnek veri `app/utils/tohum-veri.ts` (2 ürün). |
| D5 | Bilinmiyor (elle) | Demo videosu. |
| D6 | Bilinmiyor (elle) | Kısa rapor. |
| D7 | Bilinmiyor | Temiz `npm install` denenmedi. `postinstall: nuxt prepare` var; Firebase `.env` olmadan çalışmaz. |
| D8 | Bilinmiyor (elle) | Kopya kontrolü yapılamaz. |

## Özet

| Bölüm | Tamam | Kısmen | Eksik | Bilinmiyor | Toplam |
|---|---|---|---|---|---|
| K Kapsam | 3 | 5 | 0 | 1 | 9 |
| T Teknoloji | 3 | 6 | 4 | 0 | 13 |
| S Sayısal | 3 | 3 | 10 | 0 | 16 |
| AD Atomic Design | 2 | 4 | 0 | 0 | 6 |
| F Klasör | 1 | 2 | 2 | 0 | 5 |
| R Render | 0 | 1 | 3 | 2 | 6 |
| V Veri | 2 | 5 | 5 | 0 | 12 |
| P Sayfalar | 13 | 7 | 13 | 0 | 33 |
| Y Yapay zeka | 1 | 3 | 1 | 3 | 8 |
| D Teslim | 0 | 3 | 0 | 5 | 8 |
| **Toplam** | **28** | **39** | **38** | **11** | **116** |

## Çelişkiler (CLAUDE.md ile GEREKSINIMLER.md)

1. **Mobil uyum:** CLAUDE.md "Kapsam dışı: mobil uyum". GEREKSINIMLER S14, K5, P27, P28: 3 kırılım, mobil menü ve mobil filtre paneli zorunlu. Belge geçerlidir.
2. **Sunucu:** CLAUDE.md Nitro `server/api` ve Firestore'dan ürün okuma. GEREKSINIMLER T9, V1, S10, F4: Express + yerel `.json` + `server-api/`, `json-server` olmaz. Doğrudan çelişki.
3. **Nuxt sürümü:** CLAUDE.md ve README "Nuxt 3"; `package.json` `nuxt ^4.6.4` ve `app/` dizini (Nuxt 4). Gereksinim "Nuxt 3".
4. **Şablon tanımı:** CLAUDE.md "Şablon = `app/components/templates` + `app/layouts`" ve bu klasörde `KategoriSayfasi`/`CinsiyetAnaSayfa`. GEREKSINIMLER AD4: şablon yalnızca `layouts/`, veri içermez; S2: en az 4 layout. Şablon klasörü belgede yok.
5. **Molekül kuralı:** CLAUDE.md organizma ve moleküle `Base` öneki ve `StockBalloon`'u molekül sayıyor; GEREKSINIMLER AD2 moleküllerin store kullanamamasını istiyor (uyumlu), fakat S3-S5 sayıları (15/12/8) CLAUDE.md'de hedef olarak yok. Mevcut bileşen sayısı (30 toplam) 35 toplam atom+molekül+organizma şartına yetmez.
6. **Store adları ve zorunlu store:** CLAUDE.md Türkçe adlar (`kullanici`, `sepet`...). GEREKSINIMLER F2 İngilizce adlar ve `catalog.ts` önerir. Katalog store'u CLAUDE.md'de yok.
7. **Dil:** CLAUDE.md değişken/dosya adları Türkçe; belge örnekleri İngilizce. Belge dili zorunlu kılmıyor.
8. **Yapay zeka dosyaları:** CLAUDE.md `AI-LOG.md`'den söz etmiyor; GEREKSINIMLER Y2/D3 zorunlu.
9. **Render modu:** CLAUDE.md `routeRules`/SSG/CSR'den söz etmiyor; GEREKSINIMLER R1-R2, S12 zorunlu.
10. **Kapsam:** CLAUDE.md "yol haritası" kampanya, marka, bilgilendirme, 404 sayfalarını içermiyor; P5, P6, P18-P25 zorunlu.
11. **Geçiş kuralı:** CLAUDE.md `server/`, `stores/`, `plugins/` dosyalarına dokunmayı yasaklıyor; GEREKSINIMLER T4 (açık `any` yok) için 4 yasaklı yerde (`stores/kullanici.ts`, `server/api/*`) düzeltme gerekiyor.
12. **Kişisel veri/örnek:** V10 test kullanıcısı ve örnek sipariş ister; CLAUDE.md kural 5 kişisel veri yasağı (uydurma değer ile uyumlu).

## Karar gerekenler

Hocaya sorulacaklar:
1. Nitro `server/api` + Firestore, Express şartının yerine geçer mi? Geçmezse `server-api/` Express uygulaması yazılacak mı? (T9, V1-V6, S10, F4)
2. Mobil uyum zorunlu mu? (S14, P27, P28; CLAUDE.md kapsam dışı yazıyor)
3. Hedef site (Bershka) onaylı mı? Marka, kampanya, bilgilendirme sayfaları Bershka'da hangileri? (K1, K2, P5, P6, P18-P23)
4. "Şablon" tanımı: `components/templates` kabul mi, yoksa yalnızca `layouts/` (en az 4) mü? (AD4, S2)
5. SSG için `nuxt generate` ile Firestore/Nitro ürün verisi nasıl ele alınacak? (R2, R6)
6. 100 ürün ve 10 kategori / 8 marka şartı: Firestore'a mı yoksa JSON dosyasına mı yazılacak? (V6)

Kullanıcıya sorulacaklar:
1. Atomic Design Faz 1'e geçilsin mi? Mevcut durum: 0 atom, 0 molekül, 0 organizma klasörü; S3-S5 için en az 15/12/8 bileşen çıkarılması gerekiyor.
2. `catch (e: any)` yerine `unknown` ve ortak hata yardımcısı: `stores/` ve `server/` kapsam dışı kuralıyla çelişiyor, izin verilecek mi? (T4)
3. `routeRules`, `useSeoMeta`, route middleware (en az 3), 2 layout daha, 3 composable daha ve `error.vue` eklenecek mi? (T2, T7, T8, S2, S7, S8, R1-R3, P24-P25)
4. `AGENTS.md` yerine `CLAUDE.md` kabul mi; `AI-LOG.md` (en az 10 kayıt) oluşturulacak mı? (Y1, Y2)
5. Commit sayısı 17, gerekli 50: kalan işler küçük commit'lerle bölünecek mi? (S16, Y6)
6. `firestore.rules` içinde düz yazılı admin uid ve `.gitignore` içinde `.env` satırının varlığı elle kontrol edilsin. (V11, Y5)
7. README güncellenecek mi (sayfa-render tablosu, sayfa listesi, bilinen eksikler, seçim gerekçesi)? (D2)
8. Elle yapılacaklar: demo videosu (D5), kısa rapor (D6), depo erişimi (D1), savunma hazırlığı (Y7).
