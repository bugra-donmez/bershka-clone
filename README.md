# Bershka Klonu

Bershka e-ticaret sitesinin ders projesi olarak hazırlanmış bir klonu. Ürün keşfinden ödeme adımlarına ve sipariş takibine kadar çalışır. **Gerçek ödeme alınmaz.** Gerçek kart bilgisi girilmemelidir; deneme için aşağıdaki "Test için" bölümündeki numara kullanılır.

## Yasal not

Bilgilendirme sayfaları (`/hakkimizda`, `/sss`, `/iletisim`, `/gizlilik`, `/iade-kosullari`, `/kullanim-kosullari`) örnek metindir; her birinde "Örnek metin, ders projesi" notu bulunur. İletişim formu doğrulama yapar ama hiçbir yere göndermez; `destek@ornek.example` uydurma bir adrestir.

Bu proje yalnızca eğitim amaçlı bir ders ödevidir. Bershka ile Inditex Grubu ile hiçbir bağlantısı, onayı ya da ortaklığı yoktur. Bershka adı ve tasarımı ilgili hak sahiplerine aittir. Projede orijinal fotoğraf, video, logo ya da site kodu kullanılmamıştır. Proje ticari amaçla kullanılamaz ve yayınlanamaz.

## Telifli içerik

- Site adı ve logo yazısı ("BERSHKA") projenin konusu olduğu için düz metin olarak kullanılır.
- Program, koleksiyon, marka, kişi ve karakter adları nötr, uydurma Türkçe adlarla değiştirildi; bunlardan türeyen adres yolları da yenilendi. Ürün, marka ve yorum verisi uydurmadır.
- Görseller telifsiz kaynaklardan alınmıştır, kaynak listesi [GORSEL-KAYNAKLARI.md](GORSEL-KAYNAKLARI.md) içindedir.
- Dış yazı tipi yüklenmez; sistem yazı tipi kullanılır.
- Ödeme adımındaki kart ağı adları (VISA, MASTERCARD, TROY) kart türünü göstermek için kalmıştır.

## Yığın

- Nuxt 3 (future.compatibilityVersion: 4 ile app/ dizin yapısı), Vue 3 (`<script setup>`), TypeScript
- Durum yönetimi: Pinia + pinia-plugin-persistedstate
- Kimlik doğrulama ve veritabanı: Firebase Auth + Cloud Firestore
- Sunucu tarafı: ürünler Express API'den (`server-api`) okunur
- Stil: düz CSS, bileşen başına `<style scoped>` (UI kütüphanesi yok)
- Font: sistem yazı tipi (Helvetica Neue / Arial), görseller: `public/gorseller/` altındaki telifsiz fotoğraflar

## Özellikler

- Giriş, kayıt ve parola sıfırlama
- Arama katmanı ve menü paneli
- Kadın ve erkek kategori sayfaları (alt sekmeler, filtre, sonsuz kaydırma)
- Ürün detay sayfası (galeri, beden kılavuzu, stok bilgisi, mağaza penceresi)
- Sepet ve favoriler (giriş yapınca Firestore'da saklanır)
- Stok beden bazında tutulur ve sipariş verilirken düşer; tükenen ürün kartta TÜKENDİ görünür
- Ödeme akışı: gönderi yöntemi, adres, ödeme yöntemi, sipariş özeti
- Sipariş alındı sayfası ve hesap sayfaları (siparişler, iadeler, bakiye, bilgilerim)
- Toplu iade: "Hazırlanıyor" durumundaki sipariş tümüyle iade edilir, stok geri döner

## Ürün verisi

Ürün kataloğu Express API'den gelir. Güncel stok Firestore'daki `stoklar` koleksiyonunda durur (doküman adı ürün id'si, içerik `{ stok: { beden: adet } }`). Doküman yoksa API'deki başlangıç stoğu geçerlidir; sipariş ve iade transaction'ları dokümanı gerektiğinde oluşturur. Firestore koleksiyonları: `sepetler`, `favoriler`, `adresler`, `profiller`, `siparisler`, `stoklar`, `yorumlar` (doküman adı `{uid}_{urunId}`, ürün başına tek yorum; okuma herkese açık, yazma ve silme yalnızca sahibi). Her renk ayrı bir kayıttır; boylar, ölçü tablosu, bileşim gibi bilgiler API kaydında saklanır.

İlk ürünleri yazmak (ve iade testi için stoğu başa almak) için:

1. `app/pages/admin/tohumla.vue` içindeki `ADMIN_UID` değerini kendi Firebase kullanıcı UID'inle değiştir.
2. `firestore.rules` içindeki `ADMIN_UID` değerini de aynı UID ile değiştir ve kuralları Firebase konsolunda yayınla.
3. Bu hesapla giriş yapıp `/admin/tohumla` sayfasını aç ve ürünleri yaz. "STOĞU BAŞA AL" düğmesi tüm ürünlerin `stoklar` dokümanını başlangıç stoğuyla yazar (API çalışıyor olmalı).
4. **Kuralları yayınla:** `firestore.rules` içeriğini Firebase konsolunda Firestore → Rules sekmesine yapıştırıp yayınla. Yeni `stoklar` kuralı yayınlanmadıkça sipariş ve iade çalışmaz.

`ADMIN_UID` yer tutucudur; gerçek UID'ini paylaşma.

## Atomic Design

Arayüz Brad Frost'un Atomic Design yöntemine göre kurulmuştur. Bileşen adları klasörden bağımsızdır (`nuxt.config.ts` içinde `pathPrefix: false`), bu yüzden `AtomsProductCard` değil `ProductCard` yazılır.

| Katman | Klasör | Rol |
|---|---|---|
| Atom | `app/components/atoms` | En küçük parçalar. Yalnızca props ve emit; başka bileşen, store ya da composable yok. Hepsi `Base` önekiyle adlanır. |
| Molekül | `app/components/molecules` | Birkaç atomun tek bir iş yapan birleşimi. Yalnızca props, emit ve slot. |
| Organizma | `app/components/organisms` | Arayüzün belirgin bölümü. Atom, molekül ve başka organizma içerebilir; store ve composable burada kullanılır. |
| Şablon | `app/layouts` | Sayfa iskeleti: yalnızca yerleşim ve slot. Veri, store ve script yok. |
| Sayfa | `app/pages` | Şablonun gerçek veriyle dolu hâli. Rota ve veri çekme (`useFetch`, `useUrunler`) burada. |

### Bileşenler

| Katman | Bileşenler |
|---|---|
| Atom (17) | BaseBadge, BaseButton, BaseCheckbox, BaseDot, BaseError, BaseHeading, BaseIcon, BaseImage, BaseInput, BaseLink, BaseOverlay, BasePrice, BaseQr, BaseRating, BaseSelect, BaseSpinner, BaseTextarea |
| Molekül (26) | KategoriKutusu, SlaytGostergesi, AccountLink, AdresKarti, AkordeonMaddesi, BilgiGezinti, CaptchaKutu, CartLink, CheckoutStepActions, DurumKutusu, FavoriteButton, FormAlan, FormMetin, FormSecim, KampanyaKarti, MarkaKarti, OrderCard, OrderLineItem, ProductPrice, SayfalamaKontrol, SearchTrigger, SizeSelector, StockBalloon, SummaryRow, YildizSecimi, YorumKarti |
| Organizma (42) | MobilFiltrePaneli, MobilMenu, MiniSepet, UrunOnizlemePenceresi, AccountPanel, AccountShell, AccountSidebar, AdresFormu, AdresListesi, AdresPenceresi, AppFooter, AppHeader, AppMain, AppShell, AuthFrame, BilgiSayfasi, CartAddedPanel, CartTabs, CheckoutAddress, CheckoutCardForm, CheckoutDelivery, CheckoutPayment, CheckoutReview, CheckoutSummary, CinsiyetAnaSayfa, DeletedToast, FavoriteToast, FilterSidebar, HeroBanner, IletisimFormu, KategoriSayfasi, MenuPanel, ProductCard, ProductSlider, RecommendStrip, SearchOverlay, SidePanel, StockModal, StoreFinder, UrunIzgarasi, UrunYorumlari, YorumFormu |
| Şablon (4) | `default`, `odeme`, `auth`, `account` |

### Bağımlılık kuralları

- Alt katman üst katmanı çağırmaz: atom → hiçbir bileşen; molekül → yalnızca atom; organizma → atom, molekül ve başka organizma.
- Atom ve molekül store, composable, `useFetch`, `useRoute` ya da `useRouter` kullanmaz.
- `layouts` yalnızca `AppShell` ve çerçeve organizmalarını (`AuthFrame`, `AccountShell`) yerleştirir. `default`, `auth` ve `account` aynı üst çerçeveyi `AppShell` ile paylaşır.
- Renk, yazı ve boşluk değerleri `app/assets/css/main.css` içindeki CSS değişkenlerinden gelir.
- Bileşen adları tüm klasörlerde benzersizdir.

## Responsive

Ekran sınıfları ve `@media` biçimi (tüm projede aynı):

| Sınıf | Aralık | Sorgu |
|---|---|---|
| Mobil | 767px ve altı | `@media (max-width: 767px)` |
| Tablet | 768–1023px | `@media (min-width: 768px) and (max-width: 1023px)` |
| Masaüstü | 1024px ve üstü | `@media (min-width: 1024px)` |

- 1023px ve altında header'da hamburger düğmesi çıkar (`aria-label="Menüyü aç"`, `aria-expanded`, `aria-controls`); masaüstü menü ve `MenuPanel` gizlenir. Header'da logo, arama, favoriler ve sepet simgeleri kalır; header yüksekliği 48px olur.
- `MobilMenu` organizması soldan açılan paneldir: KADIN ve ERKEK akordeonları (masaüstü menüyle aynı `KADIN_MENU` / `ERKEK_MENU` verisi ve bağlantıları), arama, hesap, favoriler ve sepet. `role="dialog"`, `aria-modal`, Esc, arka plana tıklama, odak tuzağı (`useDialogOdak`), rota değişince ve masaüstü genişliğine geçince kapanır. Açık/kapalı durumu `arayuz` store'unda (`mobilMenuAcik`).
- Footer tablette iki, mobilde tek sütundur; dokunma hedefleri en az 44x44 px. `body` yatay kaydırma yapmaz.
- Liste sayfaları (kategori, `/urunler`, `/arama`, `/markalar`, `/marka/[slug]`, `/kampanyalar`, `/favoriler`) `main.css` içindeki tek `.kart-izgarasi` sınıfını kullanır: mobilde 2, tablette 3 sütun; masaüstü sütun sayısı bileşenin `--kolon` değeridir.
- Dokunmatik (`hover: none`) ya da 1023px altında ürün kartı düğmeleri ve beden seçenekleri en az 44x44 px'tir.
- Kategori sayfalarında 1023px altında kenar çubuğu yerine sonuç sayısı, sıralama ve FİLTRELE düğmesi (uygulanmış filtre sayısı rozetiyle) vardır. Düğme `MobilFiltrePaneli`'ni açar: sağdan açılan `role="dialog"` panel, içinde `FilterSidebar`, altta TEMİZLE ve SONUÇLARI GÖSTER (n). Esc, arka plana tıklama, odak tuzağı, rota değişimi ve masaüstü genişliğine geçiş desteklenir. Açık durumu `arayuz` store'unda (`filtrePaneliAcik`, kalıcı değil); filtre değerleri `KategoriSayfasi`'ndadır.
- `/kampanyalar` istisnadır: mobilde 1, tablette ve masaüstünde 2 sütun.
- Ürün sayfası 1023px ve altında tek sütundur: yatay kaydırılan galeri (mobilde 1, tablette 2 görsel), altında galeri düğmeleri ve bilgi kutusu. Tablette alttaki görsel ve bilgi satırları iki sütun kalır. Öneriler yatay kaydırılan `scroll-snap` şerididir. Beden, favori, yıldız ve sepete ekle düğmeleri en az 44 px'tir. `StockModal` ve `StoreFinder` mobilde tam ekran açılır.
- Ana sayfalar (`/`, `/kadin`, `/erkek`): banner tam genişlik; `/` kategori kutuları mobilde 2, tablette 3 sütun; `/kadin` ve `/erkek` ızgaraları mobilde 2, tablette 4 sütun; `ProductSlider` parmakla kaydırılır, ok düğmeleri 44 px'tir.
- Sepet (`/sepet`) 1023px ve altında tek sütundur: ürünler yatay kart (solda görsel), özet ve onay düğmesi altta tam genişlik. Adet düğmeleri 44 px'tir; ayrı sil düğmesi yoktur, adet 1 iken − ürünü siler. `CartTabs` yatay kayar; bildirim çubukları ekrana sığar. `MiniSepet` ve `CartAddedPanel` düğmeleri 44 px'tir.
- Ödeme (`/odeme`, `odeme` layout'u): header 48px, yan boşluk 16px; tek sütun (adımlar, form, altta sipariş özeti, en altta bağlantılar). Mobilde form alanları ve ödeme yöntemleri tek sütun, onay düğmesi tam genişlik, geri bağlantısı altında. `/siparis-alindi/[id]` mobilde düğmeleri alt alta dizer.
- Hesap (`/hesap/**`): `AccountSidebar` 1023px altında üstte yatay kaydırılan sekme çubuğudur (masaüstüyle aynı menü listesi; aktif sayfa `aria-current="page"` ile belirtilir ve görünür alana kaydırılır). Sipariş, iade, bakiye ve yorum satırları sarar; adres kartları, adres formu ve bilgilerim formu mobilde tek sütundur.
- Giriş/kayıt sayfaları ve `AccountPanel`, bilgi sayfaları (gezinti üstte yatay, metin altta tek sütun) ve `error.vue` küçük ekranda tek sütundur, dokunma hedefleri 44 px'tir.
- Mobilde girdiler en az 16px yazı boyutundadır (iOS yakınlaştırmasın): atomlar için `main.css`'te tek kural, atom olmayan girdiler (`AccountPanel`, `StockModal`) kendi bileşeninde. 1023px altında `--girdi-yukseklik` 44px olur.
- Düzen farkları yalnızca CSS iledir; ekran boyutuna göre farklı DOM çizilmez.

## Görsel yaklaştırma

Faz G1: header ve ana sayfalar (`/`, `/kadin`, `/erkek`) masaüstünde (≥1024px) referans ekran görüntülerinden ölçülen değerlere yaklaştırıldı (1848px genişlik, yaklaşık ±%10). Tarayıcıda yan yana karşılaştırılmadı. Görseller telifsiz fotoğraflardır (Faz I2), bölüm adları ve etiketler uydurmadır.

| Bölüm | Ölçü |
|---|---|
| Header | 48px, altta 1px siyah çizgi, yan boşluk 38px, logo 34px, menü 14px (aralık 30px), arama 250px (iki yanında 1px siyah çizgi), sağ grup 14px (aralık 30px); 1024px'e doğru orantılı daralır |
| Hero | tam genişlik, en çok 724px; 40px açık gri kare düğmeler; 40px başlık kutusu; slayt göstergeleri |
| Kadın hero | 7x2 görsel ızgarası, otomatik geçiş, duraklat ve ileri düğmesi (mobil ve tablette 4x2) |
| Kategori kutuları | bitişik, 4:5, siyah ve beyaz dönüşümlü, 22px kalın etiket (`/` sayfasında 5 sütun) |
| Stil bölümü (`/kadin`, `/erkek`) | siyah zemin, 40px başlık, 4 görsel, 20px etiket, 276x50 çerçeveli düğme |

`HeroBanner` artık video kullanmaz. Yazı tipi, renkler, hero ve header yüksekliği `main.css` değişkenlerindedir.

Faz G2: menü paneli, sepet ve ürün sayfasının bilgi kartı masaüstünde (≥1024px) aynı yöntemle yaklaştırıldı (~1900px genişlik, ±%10; tarayıcıda denenmedi).

| Bölüm | Ölçü |
|---|---|
| Menü paneli | `min(40vw, 765px)`, kaplama %55, arama satırı 40px, sol boşluk 29px, büyük başlık 26px, liste 12px / 26px |
| Sepet sekmeleri | 16px kalın, satır 71px |
| Boş sepet | 18px başlık, 14px metin (en çok 270px), 48px siyah düğme |
| Dolu sepet | görsel en çok 377px (2:3), özet 345px, adet kontrolü 80x34, onay düğmesi 48px, kampanya kutusu 58px |
| Öneri şeridi (sepet) | açık gri zemin, 4 sütun |
| Ürün bilgi kartı | 476px, sağ 34px, alt 38px, ad ve fiyat 16px, renk karesi 28px, düğme 40px |

Menüdeki marka, kişi ve koleksiyon adları uydurma Türkçe adlarla değiştirildi; bağlantı yolları Faz C1'de yeni adlara göre güncellendi (bkz. "Telifli içerik").

## Sayfa render stratejisi

Strateji `nuxt.config.ts` içindeki `routeRules` ile tanımlıdır. Kuralı olmayan sayfalar Nuxt varsayılanı (SSR) ile çalışır.

| Yol | Strateji | Neden |
|---|---|---|
| `/hakkimizda`, `/gizlilik`, `/iade-kosullari`, `/kullanim-kosullari` | SSG (`prerender`) | Metin sabit; derlemede bir kez üretilir, her istekte sunucu çalışmaz. |
| `/` | SSR | Ürün şeridi güncel veriyle ve arama motorunun görebileceği biçimde gelir. |
| `/kadin`, `/erkek` | SSR | Vitrin içeriği, ilk yüklemede hızlı çizilmeli ve indekslenmeli. |
| `/kadin/**`, `/erkek/**` | SSR | Kategori listeleri güncel stokla ve indekslenebilir olmalı. |
| `/urun/**` | SSR | Ürüne özgü başlık ve açıklama paylaşım ile arama için sunucuda yazılır. API yorumları sunucuda gelir (`?yorumSayfa=` URL'de durur); kullanıcıların Firestore yorumları yalnızca tarayıcıda yüklenir. |
| `/arama` | SSR (varsayılan) | Sonuçlar `?q=` ve `?sayfa=` ile sunucuda çekilir; sayfa `noindex` işaretlidir. |
| `/markalar`, `/marka/[slug]` | SSR (varsayılan) | Marka sayfası markaya özgü başlık ve ürün listesiyle indekslenebilir olmalı; `?sayfa=` ve `?siralama=` URL'de durur. |
| `/kampanyalar` | SSR (varsayılan) | Herkese açık vitrin içeriği, sunucuda çizilir. Kampanya verisi ürün listesi içermediği için `/kampanya/[slug]` yoktur. |
| `/sepet` | CSR (`ssr: false`) | İçerik kullanıcıya özel ve tarayıcıdaki oturuma bağlı; sunucuda çizmenin faydası yok. |
| `/hesap/**` | CSR (`ssr: false`) | Giriş gerektiren, kullanıcıya özel sayfalar (`/hesap/yorumlarim` ve `/hesap/adreslerim` dahil). |

Her sayfa `useSayfaSeo` composable'ı ile başlık, açıklama ve Open Graph etiketlerini (`og:title`, `og:description`, `og:type`, `og:site_name`) ayarlar; başlık şablonu `%s | Bershka Klonu`. Giriş, kayıt, hesap, ödeme, sipariş alındı ve admin sayfaları `noindex` işaretlidir.

Route middleware'ler (`app/middleware`, 3 adet): `giris-gerekli` (hesap sayfaları, `/odeme`, `/siparis-alindi/[id]`; girişsiz kullanıcı `/giris`'e gider), `misafir` (`/giris`, `/kayit`; girişli kullanıcı `/hesap`'a gider), `sepet-dolu` (`/odeme`; sepet boşsa `/sepet`'e gider). Yalnızca tarayıcıda çalışırlar.

Composable'lar (`app/composables`, 8 adet): `useDialogOdak` (pencere odak tuzağı, kaydırma kilidi, odağı geri verme; `AdresPenceresi`, `UrunOnizlemePenceresi`, `MiniSepet` kullanır), `sepete-ekle`, `odeme-toplam`, `useUrunler`, `useSayfaSeo`, `useIstemciHazir` (kalıcı store değerlerini mount sonrası verip hidrasyon uyuşmazlığını önler), `useEscKapat` (Esc ile panel kapatma), `useSonsuzKaydirma` (kategori listesinde sonsuz kaydırma).

## Kurulum

Gereksinim: Node.js 20 veya üzeri.

1. Bağımlılıkları yükle:

   ```bash
   npm install
   ```

2. `.env.example` dosyasını `.env` olarak kopyala:

   ```bash
   cp .env.example .env
   ```

   Windows komut isteminde: `copy .env.example .env`

   Değerleri Firebase konsolunda **Project settings → Your apps** altında web uygulamasının yapılandırma kodundan alıp `.env` içine yaz. `.env` dosyası Git'e eklenmez, paylaşma.

3. Firebase konsolunda Authentication'da e-posta/parola girişini aç ve Firestore veritabanını oluştur. Firestore'da **Rules** sekmesine `firestore.rules` dosyasının içeriğini yapıştırıp yayınla. Bu dosya depoda belge olarak durur, kendiliğinden yayınlanmaz.

## Çalıştırma

Site ürün verisini Express API'den (`server-api`, `http://localhost:3001`) alır; bu yüzden API çalışmadan ürünler yüklenmez. Tek komutla ikisi birlikte açılır:

```bash
npm run dev:tum
```

Yalnızca site için `npm run dev` kullanılır, ama API ayrıca (`npm run api`) açık olmalıdır. Geliştirme sunucusu `http://localhost:3000` adresinde açılır. API adresi `NUXT_PUBLIC_API_BASE` ile değiştirilir (`.env.example`).

Tip denetimi:

```bash
npx nuxi typecheck
```

## API

`server-api/` altında ayrı çalışan bir Express 5 + TypeScript API vardır. Veri, `server-api/data/*.json` dosyalarından okunur (100 ürün, 10 kategori, 8 marka, 4 kampanya, 60 yorum, 8 mağaza; hepsi uydurma). Site ürünleri artık bu API'den `katalog` Pinia store'u ile okur. Güncel stok (sipariş ve iade) Firestore `stoklar` koleksiyonunda tutulur. API ürün yanıtlarındaki `stok` alanı başlangıç stoğudur.

```bash
npm run api        # API: http://localhost:3001/api
npm run dev:tum    # Nuxt (3000) ve API (3001) birlikte
npm run api:veri   # JSON verisini yeniden üretir (deterministik)
npm run api:kontrol  # API'yi kendisi başlatıp 12 uç noktayı dener
npm run typecheck:api
```

Port `API_PORT` ortam değişkeniyle değişir (varsayılan 3001, `.env.example` içinde). CORS yalnızca `http://localhost:3000` için açıktır.

| Yol | Açıklama |
|---|---|
| `GET /api/saglik` | Sağlık denetimi |
| `GET /api/urunler` | Filtre: `cinsiyet`, `kategori`, `marka`, `renk`, `beden`, `minFiyat`, `maxFiyat`, `indirimli`. Sıralama: `siralama=yeni\|fiyat-artan\|fiyat-azalan\|ad`. Sayfalama: `sayfa`, `sayfaBoyutu` (en çok 100) |
| `GET /api/urunler/:id` | Ürün detayı |
| `GET /api/urunler/:id/benzer` | Aynı kategoriden en çok 8 benzer ürün |
| `GET /api/urunler/:id/yorumlar` | `siralama=en-yeni\|puan`, `sayfa`, `sayfaBoyutu` |
| `GET /api/kategoriler` | Kategori listesi |
| `GET /api/kategoriler/:slug` | Tek kategori |
| `GET /api/markalar` | Marka listesi |
| `GET /api/markalar/:slug` | Tek marka |
| `GET /api/kampanyalar` | Kampanya listesi |
| `GET /api/arama?q=` | Arama (`q` zorunlu), `sayfa`, `sayfaBoyutu` |
| `GET /api/magazalar?sehir=` | Mağaza listesi, isteğe bağlı şehir süzgeci |

Sayfalı yanıt: `{ veri, toplam, sayfa, sayfaBoyutu, toplamSayfa }`. Hata: `{ hata: { kod, mesaj } }` (geçersiz parametre 400 `GECERSIZ_ISTEK`, bulunamayan kaynak 404 `BULUNAMADI`, beklenmeyen 500 `SUNUCU_HATASI`). `kategori`, `marka`, `renk` ve `beden` virgülle birden çok değer alır.

## Test için

Ödeme sayfasında deneme amacıyla `4242 4242 4242 4242` kart numarası kullanılabilir. Hiçbir ödeme alınmaz, kart bilgisi saklanmaz.

## Notlar

- Ürünler Express API'den (`/api/urunler`), güncel stok Firestore `stoklar` koleksiyonundan okunur.
- Stok ve iade işlemleri tarayıcıdan yazılır (sunucu doğrulaması yok); ders projesi için kabul edildi.
- Mobil uyum henüz yapılmadı (yol haritasında). Gerçek ödeme entegrasyonu kapsam dışıdır.

## Bilinen eksikler

- Görsel değişikliğinden önce oluşan sepet ve sipariş kayıtları eski görsel adreslerini göstermeye devam edebilir.

## Geliştirme süreci

Proje önce bir sohbet asistanıyla adım adım kuruldu, sonrasında Claude Code ile proje klasöründe geliştirildi (tip denetimi, hata düzeltmeleri, belgeler). Değişiklikler `git` geçmişinde küçük commit'lerle izlenebilir.
Yapay zeka kullanımının kaydı [AI-LOG.md](AI-LOG.md) dosyasındadır. Hocanın gereksinimlerinin madde madde listesi [GEREKSINIMLER.md](GEREKSINIMLER.md) dosyasındadır.