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

## Veri modeli

- Her renk ayrı bir ilan kaydıdır. Aynı ürünün renkleri `model` alanıyla birbirine bağlanır ve `kardesler` listesinde yer alır.
- Ürüne ait her bilgi kayıtta durur: boylar, beden stoğu (`stok`), tükenen boylar, ölçü tablosu, bileşim, bakım, üretim yeri, model boyu, referans kodu.
- Sayfalar bu bilgileri hesaplamaz, yalnızca kayıttakini çizer. Bir alan yoksa ilgili bölüm sayfada gösterilmez.
- `stok` beden → adet haritasıdır. `tukenBedenler` kayda yazılmaz, okuma sırasında stoğu 0 olan bedenlerden türetilir.
- Ürünler Firestore'daki `urunler` koleksiyonundan okunur (`/api/urunler`, doküman adı `String(id)`). Şimdilik 2 doküman vardır (`app/utils/tohum-veri.ts`, geçici `pages/admin/tohumla.vue` ile yazılır).

## Firestore

Koleksiyonlar: `sepetler`, `favoriler`, `adresler`, `profiller` (doküman adı kullanıcının uid'si), `siparisler` (`kullaniciId` alanına göre) ve `urunler` (doküman adı `String(id)`; okuma herkese açık, yazma yönetici, giriş yapmış kullanıcı yalnızca `stok` alanını değiştirebilir). Güvenlik kuralları her kullanıcıyı yalnızca kendi verisine erişecek şekilde sınırlar. Yeni bir koleksiyon eklenirse kurallar da birlikte güncellenir.

## Kod kuralları

- Değişken, dosya ve arayüz metinleri Türkçedir. Başlıklar Bershka'daki gibi büyük harfle gösterilir ve `toLocaleUpperCase('tr')` kullanılır.
- Fiyatlar her yerde `fiyatYaz()` ile `1.299,00 TL` biçiminde yazılır.
- Renk, boşluk ve ölçü değerleri mümkün olduğunca `main.css` içindeki CSS değişkenlerinden alınır.
- Yeni bileşen `app/components` içine eklenir. Nuxt otomatik içe aktarma kullanıldığı için içe aktarma satırı yazılmaz.
- Paneller (`SidePanel`) ve açılır pencereler ortak bileşenlerle kurulur. Aynı yapı yeniden yazılmaz.

## Çalışma kuralları

1. Bershka'nın görmediğin bir ekranını tahmin etme. Referans görüntü iste. Referans görüntüler `referans/` klasöründedir.
2. Büyük bir değişiklikten önce ne yapacağını kısaca açıkla, sonra uygula.
3. Her değişiklikten sonra tip denetimini çalıştır ve sonucu bildir.
4. `.env` dosyasını okuma, düzenleme ve içeriğini yazma.
5. Kişisel bilgi (ad, e-posta, telefon, adres, kimlik) kullanma. Örnek veride uydurma değerler kullan.
6. Mevcut davranışı bozmadan ilerle. Değişiklikler küçük ve geri alınabilir olsun.

## Durum

Tamamlananlar: giriş ve kayıt paneli, parola sıfırlama, arama katmanı, menü paneli, sepete eklendi paneli, ürün kartı, kategori sayfası (alt sekmeler, filtre, sonsuz kaydırma, görünüm düğmesi), ürün detay sayfası (galeri, beden kılavuzu, boylar, stok balonu, mağaza penceresi, bilgi panelleri), Firestore'a bağlı sepet, favori ve sipariş, ödeme akışı, sipariş alındı sayfası, hesap sayfaları, footer, ana sayfa.

Ürünler Firestore'daki `urunler` koleksiyonundan okunuyor (şimdilik 2 doküman: erkek Oversize Ceket id 1, kadın Crop Sweatshirt id 164). Stok beden → adet haritası olarak tutuluyor. `siparisVer` Firestore transaction'ı ile stok kontrol edip düşüyor ve siparişi aynı işlemde yazıyor. Tükenmiş ürün (tüm bedenler 0) kartta TÜKENDİ gösteriyor, ürün sayfasında GELİNCE HABER VER çıkıyor. Ürün yoksa ana sayfadaki "yeni gelenler" şeridi çizilmiyor.

Sırada: iade turu (siparişte "İade et", transaction ile stok geri yazma, `hesap/iadeler` listesi, `siparisler` güncelleme kuralı). Geçici `pages/admin/tohumla.vue` iade turu bitince silinecek; o güne kadar duruyor, çünkü iade testi için stok başa alınabilmeli.

## Yol haritası

Öncelik sırasıyla:

1. **Doğrulama:** Siteyi baştan sona çalıştır (ürün seçimi, sepet, ödeme adımları, sipariş, hesap sayfaları). Konsol ve tip hatalarını gider.
2. **Görsel uyum:** Font, yazı boyutları, boşluklar ve renkler Bershka'nın ölçülerine göre ayarlanır. Ölçüler referans görüntülerden veya geliştirici araçlarından alınır.
3. **Eksik sayfa ve durumlar:** COMBO WINS % bannerı, özel sayfalar (BERSHKA MUSIC, MMBRS, YARDIM). TÜKENDİ durumu tamamlandı.
4. **Gerçek içerik:** Ürün görselleri ve videolar `public/` altından yol olarak okunur.
5. **Teslim hazırlığı:** Git geçmişi, GitHub deposu, son kontrol.
6. **Veri katmanı:** İade turu (yukarıda), ardından kalan ürünlerin Firestore'a eklenmesi ve ilan oluşturma formu. Ürünlerin Firestore'a taşınması ve stok tamamlandı.
7. **Yapı:** Bileşenlerin Atomic Design'a göre klasörlenmesi (hocanın beklentisi netleşince).