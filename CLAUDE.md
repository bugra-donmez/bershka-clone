# Bershka Klon Projesi

Hocanın gereksinimleri GEREKSINIMLER.md içindedir ve geçerlidir. CLAUDE.md ile çelişirse belgeye uyulur. Faz raporunda ilgili madde numaraları (S3, P24 gibi) yazılır.

Bershka e-ticaret sitesinin ders projesi olarak yapılan, görünümü ve akışı orijinaline birebir yakın bir klonu. Kapsam: ürün keşfinden ödeme adımlarına ve sipariş takibine kadar çalışan bir site. Gerçek ödeme alınmaz.

## Teknoloji

- Nuxt 3 (future.compatibilityVersion: 4 ile app/ dizin yapısı; `package.json`: `nuxt ^3.21.11`), TypeScript, Vue 3 (`<script setup>`). Hocanın belgesi Nuxt 3 ister; kaynak dosyalar `app/` altındadır. Kök `tsconfig.json` Nuxt 3 biçimindedir (`extends ./.nuxt/tsconfig.json`).
- Durum yönetimi: Pinia + pinia-plugin-persistedstate
- Kimlik doğrulama ve veritabanı: Firebase Auth + Cloud Firestore
- Sunucu tarafı: şu an Nuxt `server/api` (Nitro) ve Firestore. Hedef: PDF'e göre Express + yerel JSON (`server-api/`).
- Stil: düz CSS, bileşen başına `<style scoped>`. UI kütüphanesi kullanılmaz.
- Font: Inter (Bershka'nın Whyte fontu lisanslıdır)
- Görseller: şimdilik placehold.co

Kapsam dışı: gerçek ödeme entegrasyonu.

Duyarlılık (mobil, tablet, masaüstü) kapsamdadır ve Atomic Design geçişi bittikten sonra yapılır.

## Komutlar

- `npm run dev`: geliştirme sunucusu (`localhost:3000`)
- `npx nuxi prepare`: Nuxt tiplerini ve bileşen listesini yeniler. Yeni dosya veya klasör eklendikten sonra çalıştırılır.
- `npx nuxi typecheck`: tip denetimi

## Klasör yapısı

- `app/pages`: sayfalar. `kadin/` ve `erkek/` (ana sayfa + `[kategori]`), `urun/[id]`, `hesap/` (hesap.vue yok; index, siparislerim, iadeler, bakiye, bilgilerim), `odeme`, `siparis-alindi/[id]`, `sepet`, `favoriler`, `giris`, `kayit`, `urunler`.
- `app/layouts`: `default.vue` (header, paneller, footer), `odeme.vue` (sade ödeme çerçevesi), `auth.vue` (giriş/kayıt, `AuthFrame`), `account.vue` (hesap, `AccountShell`).
- `app/components`: panel bileşenleri (`AccountPanel`, `SearchOverlay`, `MenuPanel`, `CartAddedPanel`, `SidePanel`), ürün bileşenleri (`ProductCard`, `ProductSlider`, `StockBalloon`, `StockModal`), sepet bileşenleri (`CartTabs`, `DeletedToast`, `RecommendStrip`), ödeme adımları (`CheckoutDelivery`, `CheckoutAddress`, `CheckoutPayment`, `CheckoutCardForm`, `CheckoutReview`, `CheckoutSummary`), hesap bileşenleri (`BaseQr`, `FormAlan`, `FormSecim`).
- `app/stores`: `kullanici`, `sepet`, `favori`, `siparis`, `odeme`, `adres`, `profil`, `arayuz`.
- `app/utils`: yardımcılar (`fiyat`, `arama`, `menu`, `alt-sekmeler`, `olcu`, `renk`, `kart`, `teslimat`, `sehirler`, `oneri`).
- `app/composables`: `giris-gerekli`, `sepete-ekle`, `odeme-toplam`, `urunler` (`useUrunler`).
- `app/assets/css/main.css`: global tasarım değişkenleri (renk, yazı, boşluk, header yüksekliği).
- `server/api/urunler`: ürün uç noktaları.
- `server/utils`: `firestore.ts` (sunucuda Firestore okuması; `kardesler`, `renkSayisi`, `tukenBedenler` okuma sırasında üretilir).

## Atomic Design

Arayüz Brad Frost'un Atomic Design yöntemine göre kurulur (hocanın isteği). Kaynak: atomicdesign.bradfrost.com, 2. bölüm. Yöntemin beş aşaması: atom, molekül, organizma, şablon, sayfa.

### Katmanlar ve klasörler

| Katman | Klasör | Tanım |
|---|---|---|
| Atom | `app/components/atoms` | Daha fazla bölünemeyen en küçük parçalar: buton, input, onay kutusu, rozet, ikon. |
| Molekül | `app/components/molecules` | Birkaç atomun tek bir işi yapan basit birleşimi: form alanı, seçim alanı, stok balonu. |
| Organizma | `app/components/organisms` | Arayüzün belirgin bir bölümü. Atom, molekül ve gerekirse başka organizma içerir: header, footer, paneller, filtre, ödeme adımları. |
| Şablon | `app/layouts` | Sayfa iskeleti. Veri ve store içermez, yalnızca yerleşim ve slot sağlar. |
| Sayfa | `app/pages` | Şablonun gerçek veriyle doldurulmuş hâli. Veri çekme ve rota burada. |

`layouts` ve `pages` klasör adları Nuxt gereği sabittir. `atoms`, `molecules` ve `organisms` klasör adları yöntemin şartı değil, bu projenin uygulama kuralıdır. `app/components/templates` klasörü yoktur.

`KategoriSayfasi` ve `CinsiyetAnaSayfa` veri çekmeyen organizmalar olarak kalır. Veriyi (`useFetch`) sayfalar çeker ve prop ile geçer.

Asgari sayılar: 15 atom, 12 molekül, 8 organizma, 4 layout (`default`, `odeme`, `auth`, `account`).

### Sınıflandırma kuralları

1. Tek bir HTML öğesi ya da ikondan ibaretse **atom**. Atom store, composable ya da `useFetch` kullanmaz, yalnızca props ve olay (emit) ile çalışır.
2. 2-3 atomun tek bir işi yaptığı basit birleşim **molekül**.
3. Sayfanın belirgin bir bölümü, ya da store veya composable kullanan karmaşık parça **organizma**.
4. Sayfa iskeleti **şablon** (`app/layouts`). Yalnızca yerleşim ve slot sağlar; veri ve store içermez.
5. Atom başka bileşene bağımlı olmaz (AD1).
6. Molekül yalnızca props ve emit ile çalışır; store, composable ve `useFetch` kullanmaz (AD2).
7. Emin değilsen bileşeni taşıma, faz raporunda "karar gerekenler" altında yaz.

### Kurallar

- Alt katman üst katmanı çağırmaz. Organizma başka organizmayı içerebilir.
- Aynı butonu, input'u ya da rozeti her bileşende yeniden stillendirme; önce uygun atom ya da molekül var mı bak.
- Tüm atomlar `Base` önekiyle adlanır: `BaseButton`, `BaseInput`, `BaseCheckbox`, `BaseBadge`, `BaseIcon` vb.
- `nuxt.config.ts` içinde bileşenler `pathPrefix: false` ile kaydedilir. Bileşen adları klasörden bağımsız kalır (`ProductCard`, `AtomsProductCard` değil), sayfalardaki kullanım satırları değişmez.
- Renk, yazı ve boşluk değerleri `main.css` içindeki CSS değişkenlerinden (tasarım jetonları) gelir. Atomlar değerleri doğrudan yazmaz, değişkenleri kullanır.
- Bileşen adları tüm klasörler arasında benzersiz olmalı (`pathPrefix: false` yüzünden aynı ada sahip iki dosya çakışır).

### Geçiş kuralları (geçiş bitince bu alt bölüm silinir)

- Davranış, görünüm ve veri akışı değişmez. Mevcut stilleri birleştirme: farklı stilleri `variant` ya da prop olarak koru. Görünüm birebir aynı kalmalı.
- `server/`, `app/stores/`, `app/plugins/`, `firestore.rules` ve `.env` dosyalarına dokunulmaz. Bu yasak yalnızca Atomic fazları için geçerlidir. Diğer fazlarda kapsam o fazın isteğinde yazılır.
- Faz içinde kullanıcıya soru sorulmaz. Emin olunmayan bileşen taşınmaz, "atlananlar" listesine yazılır. Yalnızca faz sonunda durulur.
- Her fazın sonunda: `npx nuxi typecheck`, önemli sayfaların `curl` ile 200 dönmesi ve `git status` ile `git diff --stat` (yalnızca okuma) çalıştırılır. `git diff --stat` ile yasak klasörlerde değişiklik olmadığı doğrulanır.
- Faz raporu: değişen dosya sayısı, taşınan ya da çıkarılan bileşenler tablosu (eski yer, yeni yer, katman), atlananlar, karar gerekenler ve kullanıcının elle bakması gereken sayfalar. Rapordan sonra durulur, kullanıcı "devam" demeden sonraki faza geçilmez.
- Faz bittiğinde aşağıdaki ilerleme listesi güncellenir. Git komutları (commit, push, switch, reset, clean) kullanıcıya aittir.

### Fazlar ve ilerleme

- [x] **Faz 1:** `atoms`, `molecules`, `organisms` klasörleri, bileşenlerin taşınması, `pathPrefix: false` (`templates` klasörü yok).
- [x] **Faz 2:** `BaseButton` ve `BaseInput` (en az 5 yerde kullan).
- [x] **Faz 3a:** `BaseButton` varsayılanı `stilsiz`, `BaseCheckbox`, `BaseBadge`, `BaseSelect`, `BaseDot` ve `BaseQr` adları (toplam 8 atom).
- [x] **Faz 3b:** `BaseIcon`, `BasePrice`, `BaseImage`, `BaseLink`, `BaseError`, `BaseOverlay`, `BaseHeading`; `BaseButton` `ikon` ve `BaseInput` `bulten-kutu`/`magaza`/`kod` variant'ları (toplam 14 atom; 15. atom için envanterde yeterli tekrar yok, bkz. faz raporu).
- [x] **Faz 4:** Moleküller (`FormAlan`, `FormSecim` ve tekrar eden parçalar); toplam 14 molekül (`OrderLineItem`, `OrderCard`, `SummaryRow`, `ProductPrice`, `FavoriteButton`, `SizeSelector`, `CartLink`, `AccountLink`, `SearchTrigger`, `CheckoutStepActions` yeni; `CaptchaKutu` taşındı).
- [x] **Faz 5a:** `default` layout'undaki store/route mantığı `FavoriteToast` ve `AppMain` organizmalarına taşındı; kategori sayfalarında `useFetch` sayfaya alındı (`useUrunler` composable'ı).
- [x] **Faz 5b:** `auth` ve `account` layout'ları eklendi (4 layout); `AuthFrame`, `AccountShell`, `AccountSidebar` organizmaları; `pages/hesap.vue` kaldırıldı, giriş koruması `AccountShell` içinde.
- [ ] **Faz 6:** Organizma sayısı (en az 8) ve bağımlılık yönü son kontrolü; README'de Atomic Design bölümü.

## Veri modeli

- Her renk ayrı bir ilan kaydıdır. Aynı ürünün renkleri `model` alanıyla birbirine bağlanır ve `kardesler` listesinde yer alır.
- Ürüne ait her bilgi kayıtta durur: boylar, beden stoğu (`stok`), tükenen boylar, ölçü tablosu, bileşim, bakım, üretim yeri, model boyu, referans kodu.
- Sayfalar bu bilgileri hesaplamaz, yalnızca kayıttakini çizer. Bir alan yoksa ilgili bölüm sayfada gösterilmez.
- `stok` beden → adet haritasıdır. `tukenBedenler` kayda yazılmaz, okuma sırasında stoğu 0 olan bedenlerden türetilir.
- Ürünler Firestore'daki `urunler` koleksiyonundan okunur (`/api/urunler`, doküman adı `String(id)`). Şimdilik 2 doküman vardır (`app/utils/tohum-veri.ts`; admin hesabıyla `/admin/tohumla` sayfasından yazılır, sayfa silinmez).

## Firestore

Koleksiyonlar: `sepetler`, `favoriler`, `adresler`, `profiller` (doküman adı kullanıcının uid'si), `siparisler` (`kullaniciId` alanına göre; sahibi yalnızca `durum` ve `iadeTarihi` alanlarını, yalnızca "Hazırlanıyor" → "İade edildi" yönünde değiştirebilir, silme kapalı) ve `urunler` (doküman adı `String(id)`; okuma herkese açık, yazma yönetici, giriş yapmış kullanıcı yalnızca `stok` alanını değiştirebilir). Güvenlik kuralları her kullanıcıyı yalnızca kendi verisine erişecek şekilde sınırlar. Yeni bir koleksiyon eklenirse kurallar da birlikte güncellenir.

## Kod kuralları

- Değişken, dosya ve arayüz metinleri Türkçedir. Başlıklar Bershka'daki gibi büyük harfle gösterilir ve `toLocaleUpperCase('tr')` kullanılır.
- Fiyatlar her yerde `fiyatYaz()` ile `1.299,00 TL` biçiminde yazılır.
- Renk, boşluk ve ölçü değerleri mümkün olduğunca `main.css` içindeki CSS değişkenlerinden alınır.
- Paneller (`SidePanel`) ve açılır pencereler ortak bileşenlerle kurulur. Aynı yapı yeniden yazılmaz.
- Yeni bileşen, türüne göre `app/components` altındaki katman klasörlerinden (`atoms`, `molecules`, `organisms`) uygun olanına eklenir. Nuxt otomatik içe aktarma kullanıldığı için içe aktarma satırı yazılmaz.

### TypeScript kuralları

- `strict` açıktır.
- Açık `any` yasaktır. Hata yakalamada `catch (e: unknown)` yazılır ve hata kullanılmadan önce daraltılır.
- Tipler merkezi `app/types/` klasöründe tutulur.
- API yanıtları, store'lar ve prop'lar tiplidir.
- Options API kullanılmaz; yalnızca `<script setup lang="ts">`.

## Yapılmaması gerekenler

- Options API kullanma.
- `json-server` kullanma.
- Bershka'nın gerçek API'lerine istek atma (scraping).
- Bershka logosunu, ürün fotoğrafını ya da metnini kopyalama.
- `.env` ve gizli anahtarları okuma; repoya ya da ajan bağlamına koyma.
- Açık `any` yazma.
- Gerçek ödeme, kargo ya da stok entegrasyonu ekleme.
- Tek seferde çok büyük değişiklik yapma; işi küçük, geri alınabilir fazlara böl.

## Çalışma kuralları

1. Bershka'nın görmediğin bir ekranını tahmin etme. Referans görüntü iste. Referans görüntüler `referans/` klasöründedir.
2. Büyük bir değişiklikten önce ne yapacağını kısaca açıkla, sonra uygula.
3. Her değişiklikten sonra tip denetimini çalıştır ve sonucu bildir. Atomic Design fazlarında bu, faz sonunda yapılır (Geçiş kuralları).
4. `.env` dosyasını okuma, düzenleme ve içeriğini yazma.
5. Kişisel bilgi (ad, e-posta, telefon, adres, kimlik) kullanma. Örnek veride uydurma değerler kullan.
6. Mevcut davranışı bozmadan ilerle. Değişiklikler küçük ve geri alınabilir olsun.
7. Git: `commit`, `push`, `switch`, `reset`, `clean`, `checkout`, `restore`, `stash` ve `rebase` komutlarını yalnızca kullanıcı çalıştırır. Sen çalıştırma. Yalnızca okuma komutları (`status`, `diff`, `log`) serbesttir.
8. Her faz sonunda `AI-LOG.md`'ye bir kayıt taslağı eklenir. "Elle düzeltme" alanını kullanıcı doldurur, uydurma.

## Durum

Tamamlananlar: giriş ve kayıt paneli, parola sıfırlama, arama katmanı, menü paneli, sepete eklendi paneli, ürün kartı, kategori sayfası (alt sekmeler, filtre, sonsuz kaydırma, görünüm düğmesi), ürün detay sayfası (galeri, beden kılavuzu, boylar, stok balonu, mağaza penceresi, bilgi panelleri), Firestore'a bağlı sepet, favori ve sipariş, ödeme akışı, sipariş alındı sayfası, hesap sayfaları, footer, ana sayfa, toplu iade.

Ürünler Firestore'daki `urunler` koleksiyonundan okunuyor (şimdilik 2 doküman: erkek Oversize Ceket id 1, kadın Crop Sweatshirt id 164). Stok beden → adet haritası olarak tutuluyor. `siparisVer` Firestore transaction'ı ile stok kontrol edip düşüyor ve siparişi aynı işlemde yazıyor. Tükenmiş ürün (tüm bedenler 0) kartta TÜKENDİ gösteriyor, ürün sayfasında GELİNCE HABER VER çıkıyor. Ürün yoksa ana sayfadaki "yeni gelenler" şeridi çizilmiyor.

Toplu iade tamam: `siparis` store'undaki `iadeEt` transaction'ı siparişin tamamını iade eder; sipariş ve ürün dokümanlarını okur, her kalem için `stok[beden] += adet` yazar (silinmiş ürün dokümanı atlanır), siparişi "İade edildi" yapıp `iadeTarihi` yazar. Stok iadede hemen geri döner. Sipariş yoksa, kullanıcıya ait değilse ya da "Hazırlanıyor" değilse `IadeYapilamaz` fırlar, böylece çift iade olmaz. `hesap/siparislerim` ve `siparis-alindi/[id]` sayfalarında yalnızca "Hazırlanıyor" siparişte onaylı İADE ET düğmesi vardır; iade edilmiş siparişte durum İADE EDİLDİ görünür ve `siparis-alindi/[id]` başlığı SİPARİŞİN İADE EDİLDİ olur. `hesap/iadeler` iade edilen siparişleri (ürünler, iade tarihi, toplam) listeler. `siparisler` update kuralı bunu mümkün kılar; kural dosyası Firebase'e yayınlanmadıkça iade çalışmaz.

`pages/admin/tohumla.vue` silinmez: ilk ürünleri yazmak ve iade testi için stoğu başa almak üzere admin hesabıyla `/admin/tohumla` kullanılır.

## Bilinen sınırlar

- Stok düşme ve iade tarayıcıdan yazılır (sunucu doğrulaması yok). Ders projesi için kabul edildi.
- Siparişler hep "Hazırlanıyor" kalır; durum başka bir aşamaya ilerlemez, tek geçiş iadedir.
- GELİNCE HABER VER hiçbir yere kaydedilmez.

## Yol haritası

Sırayla:

0. [x] **Nuxt 4 → Nuxt 3 geçişi (Faz N1):** `nuxt ^3.21.11`, `future.compatibilityVersion: 4`.
1. **Atomic Design:** Faz 1-6 (yukarıdaki liste).
2. **TypeScript temizliği:** `catch` içinde `any` yerine `unknown`; merkezi `types/` içinde en az 12 tip.
3. **Nuxt gereksinimleri:** `routeRules` ile SSR 6 / SSG 4 / CSR 2, `useSeoMeta`, en az 3 route middleware, en az 6 composable, `error.vue`, sayfa geçişi, yükleme/hata/boş durum.
4. **Veri katmanı:** PDF'e göre Express + yerel JSON yapılacak.
5. **Eksik sayfalar:** arama sonuçları, marka, kampanya, 6 bilgilendirme sayfası, yorumlar, adreslerim, hızlı önizleme, adres penceresi.
6. **Responsive:** mobil, tablet, masaüstü.
7. **Bershka'ya görsel yaklaştırma:** font, yazı boyutları, boşluklar ve renkler (ölçüler referans görüntülerden veya geliştirici araçlarından alınır). Gerçek ürün görselleri ve videolar `public/` altından okunur.
8. **Teslim:** README, AI-LOG, en az 50 commit, temiz `npm install` denemesi, demo videosu, kısa rapor, depo erişimi.
