# Bershka Klon Projesi

Bershka e-ticaret sitesinin ders projesi olarak yapılan, görünümü ve akışı orijinaline birebir yakın bir klonu. Kapsam: ürün keşfinden ödeme adımlarına ve sipariş takibine kadar çalışan bir site. Gerçek ödeme alınmaz.

## Teknoloji

- Nuxt 3, TypeScript, Vue 3 (`<script setup>`)
- Durum yönetimi: Pinia + pinia-plugin-persistedstate
- Kimlik doğrulama ve veritabanı: Firebase Auth + Cloud Firestore
- Sunucu tarafı: Nuxt `server/api` (Nitro)
- Stil: düz CSS, bileşen başına `<style scoped>`. UI kütüphanesi kullanılmaz.
- Font: Inter (Bershka'nın Whyte fontu lisanslıdır)
- Görseller: şimdilik placehold.co

Kapsam dışı: mobil uyum, gerçek ödeme entegrasyonu.

## Komutlar

- `npm run dev`: geliştirme sunucusu (`localhost:3000`)
- `npx nuxi prepare`: Nuxt tiplerini ve bileşen listesini yeniler. Yeni dosya veya klasör eklendikten sonra çalıştırılır.
- `npx nuxi typecheck`: tip denetimi

## Klasör yapısı

- `app/pages`: sayfalar. `kadin/` ve `erkek/` (ana sayfa + `[kategori]`), `urun/[id]`, `hesap/` (index, siparislerim, iadeler, bakiye, bilgilerim), `odeme`, `siparis-alindi/[id]`, `sepet`, `favoriler`, `giris`, `kayit`, `urunler`.
- `app/layouts`: `default.vue` (header, paneller, footer) ve `odeme.vue` (sade ödeme çerçevesi).
- `app/components`: panel bileşenleri (`AccountPanel`, `SearchOverlay`, `MenuPanel`, `CartAddedPanel`, `SidePanel`), ürün bileşenleri (`ProductCard`, `ProductSlider`, `StockBalloon`, `StockModal`), sepet bileşenleri (`CartTabs`, `DeletedToast`, `RecommendStrip`), ödeme adımları (`CheckoutDelivery`, `CheckoutAddress`, `CheckoutPayment`, `CheckoutCardForm`, `CheckoutReview`, `CheckoutSummary`), hesap bileşenleri (`QrSahte`, `FormAlan`, `FormSecim`).
- `app/stores`: `kullanici`, `sepet`, `favori`, `siparis`, `odeme`, `adres`, `profil`, `arayuz`.
- `app/utils`: yardımcılar (`fiyat`, `arama`, `menu`, `alt-sekmeler`, `olcu`, `renk`, `kart`, `teslimat`, `sehirler`, `oneri`).
- `app/composables`: `giris-gerekli`, `sepete-ekle`, `odeme-toplam`.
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
| Şablon | `app/components/templates` ve `app/layouts` | Sayfa iskeleti: organizmaları bir düzende bir araya getirir. Veriyi kendisi çekmez, dışarıdan alır. |
| Sayfa | `app/pages` | Şablonun gerçek veriyle doldurulmuş hâli. Veri çekme ve rota burada. |

`layouts` ve `pages` klasör adları Nuxt gereği sabittir. `atoms`, `molecules`, `organisms` ve `templates` klasör adları yöntemin şartı değil, bu projenin uygulama kuralıdır.

### Sınıflandırma kuralları

1. Tek bir HTML öğesi ya da ikondan ibaretse **atom**. Atom store, composable ya da `useFetch` kullanmaz, yalnızca props ve olay (emit) ile çalışır.
2. 2-3 atomun tek bir işi yaptığı basit birleşim **molekül**.
3. Sayfanın belirgin bir bölümü, ya da store veya composable kullanan karmaşık parça **organizma**.
4. Sayfa iskeleti **şablon**. Aynı iskeleti farklı veriyle kullanan bileşenler buraya girer.
5. Emin değilsen bileşeni taşıma, faz raporunda "karar gerekenler" altında yaz.

### Kurallar

- Alt katman üst katmanı çağırmaz. Organizma başka organizmayı içerebilir.
- Yeni arayüz parçası yazmadan önce uygun bir atom ya da molekül var mı bak, yoksa doğru katmana ekle. Aynı butonu, input'u ya da rozeti her bileşende yeniden stillendirme.
- Ortak atomlar `Base` önekiyle adlanır: `BaseButton`, `BaseInput`, `BaseCheckbox`, `BaseBadge`.
- `nuxt.config.ts` içinde bileşenler `pathPrefix: false` ile kaydedilir. Bileşen adları klasörden bağımsız kalır (`ProductCard`, `AtomsProductCard` değil), sayfalardaki kullanım satırları değişmez.
- Renk, yazı ve boşluk değerleri `main.css` içindeki CSS değişkenlerinden (tasarım jetonları) gelir. Atomlar değerleri doğrudan yazmaz, değişkenleri kullanır.
- Bileşen adları tüm klasörler arasında benzersiz olmalı (`pathPrefix: false` yüzünden aynı ada sahip iki dosya çakışır).

### Geçiş kuralları (geçiş bitince bu alt bölüm silinir)

- Davranış, görünüm ve veri akışı değişmez. Mevcut stilleri birleştirme: farklı stilleri `variant` ya da prop olarak koru. Görünüm birebir aynı kalmalı.
- `server/`, `app/stores/`, `app/plugins/`, `firestore.rules` ve `.env` dosyalarına dokunulmaz.
- Faz içinde kullanıcıya soru sorulmaz. Emin olunmayan bileşen taşınmaz, "atlananlar" listesine yazılır. Yalnızca faz sonunda durulur.
- Her fazın sonunda: `npx nuxi typecheck`, önemli sayfaların `curl` ile 200 dönmesi ve `git status` ile `git diff --stat` (yalnızca okuma) çalıştırılır. `git diff --stat` ile yasak klasörlerde değişiklik olmadığı doğrulanır.
- Faz raporu: değişen dosya sayısı, taşınan ya da çıkarılan bileşenler tablosu (eski yer, yeni yer, katman), atlananlar, karar gerekenler ve kullanıcının elle bakması gereken sayfalar. Rapordan sonra durulur, kullanıcı "devam" demeden sonraki faza geçilmez.
- Faz bittiğinde aşağıdaki ilerleme listesi güncellenir. Git komutları (commit, push, switch, reset, clean) kullanıcıya aittir.

### Fazlar ve ilerleme

- [ ] **Faz 1:** Envanter (her bileşenin katmanı). `atoms`, `molecules`, `organisms`, `templates` klasörleri, dosyaların taşınması, `pathPrefix: false`. `KategoriSayfasi` ve `CinsiyetAnaSayfa` şablon olarak `templates`'e.
- [ ] **Faz 2:** `BaseButton` ve `BaseInput` atomlarını çıkar, en az 5 yerde kullan.
- [ ] **Faz 3:** `BaseCheckbox` ve `BaseBadge` atomlarını çıkar, en az 5 yerde kullan.
- [ ] **Faz 4:** Moleküller (`FormAlan`, `FormSecim` ve tekrar eden parçalar). İsteğe bağlı: şablonların veriyi dışarıdan alması (şu an `KategoriSayfasi` kendi içinde `useFetch` yapıyor). Davranış değişecekse atla.
- [ ] **Faz 5:** README'de "Atomic Design" bölümü (hangi bileşen hangi katmanda), "Ürünler şu an dosyadan sunulur" cümlesinin düzeltilmesi (Firestore, stok, toplu iade) ve "Ürün verisi" bölümü (ilk ürünler admin hesabıyla `/admin/tohumla` ile yazılır, `ADMIN_UID` hem sayfada hem `firestore.rules` içinde kendi UID'in olmalı). `CLAUDE.md`'deki "Klasör yapısı" ve "Durum" bölümleri güncellenir, bu geçişin ilerleme listesi kapatılır. Son kontrol.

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
- Yeni bileşen `app/components` içine eklenir. Nuxt otomatik içe aktarma kullanıldığı için içe aktarma satırı yazılmaz.
- Paneller (`SidePanel`) ve açılır pencereler ortak bileşenlerle kurulur. Aynı yapı yeniden yazılmaz.
- Yeni bileşen, türüne göre `app/components` altındaki katman klasörlerinden (`atoms`, `molecules`, `organisms`, `templates`) uygun olanına eklenir. Nuxt otomatik içe aktarma kullanıldığı için içe aktarma satırı yazılmaz.

## Çalışma kuralları

1. Bershka'nın görmediğin bir ekranını tahmin etme. Referans görüntü iste. Referans görüntüler `referans/` klasöründedir.
2. Büyük bir değişiklikten önce ne yapacağını kısaca açıkla, sonra uygula.
3. Her değişiklikten sonra tip denetimini çalıştır ve sonucu bildir. Atomic Design fazlarında bu, faz sonunda yapılır (Geçiş kuralları).
4. `.env` dosyasını okuma, düzenleme ve içeriğini yazma.
5. Kişisel bilgi (ad, e-posta, telefon, adres, kimlik) kullanma. Örnek veride uydurma değerler kullan.
6. Mevcut davranışı bozmadan ilerle. Değişiklikler küçük ve geri alınabilir olsun.
7. Git: `commit`, `push`, `switch`, `reset`, `clean`, `checkout`, `restore`, `stash` ve `rebase` komutlarını yalnızca kullanıcı çalıştırır. Sen çalıştırma. Yalnızca okuma komutları (`status`, `diff`, `log`) serbesttir.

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

Kalanlar:

1. **README düzeltmesi.**
2. **Atomic Design:** Faz 1-5, yukarıdaki "Atomic Design" bölümündeki fazlar ve ilerleme listesi.
3. **Küçük düzeltmeler:** favori sayacı, sepet kaydetme hatası, fatura kutusu, `kayit.vue` ve `giris.vue` çifti.
4. **Ürün sayısını artırma:** Kalan ürünlerin Firestore'a eklenmesi ve ilan oluşturma formu.
5. **Bershka'ya görsel yaklaştırma:** Font, yazı boyutları, boşluklar ve renkler Bershka'nın ölçülerine göre ayarlanır (ölçüler referans görüntülerden veya geliştirici araçlarından alınır). Gerçek ürün görselleri ve videolar `public/` altından yol olarak okunur.
6. **Eksik parçalar:** COMBO WINS % bannerı, özel sayfalar (BERSHKA MUSIC, MMBRS, YARDIM).
7. **Teslim:** Git geçmişi, GitHub deposu, son kontrol.