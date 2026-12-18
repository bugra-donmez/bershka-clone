# Bershka Klonu

Bershka e-ticaret sitesinin ders projesi olarak hazırlanmış bir klonu. Ürün keşfinden ödeme adımlarına ve sipariş takibine kadar çalışır. **Gerçek ödeme alınmaz.** Kart bilgisi girilmemelidir.

## Yasal not

Bu proje yalnızca eğitim amaçlı bir ders ödevidir. Bershka ile Inditex Grubu ile hiçbir bağlantısı, onayı ya da ortaklığı yoktur. Bershka adı, logosu ve tasarımı ile ürün, marka ve karakter adları ilgili hak sahiplerine aittir. Projede orijinal fotoğraf, video, logo ya da site kodu kullanılmamıştır. Görseller örnek (placeholder) görsellerdir. Proje ticari amaçla kullanılamaz ve yayınlanamaz.

## Yığın

- Nuxt 3 (future.compatibilityVersion: 4 ile app/ dizin yapısı), Vue 3 (`<script setup>`), TypeScript
- Durum yönetimi: Pinia + pinia-plugin-persistedstate
- Kimlik doğrulama ve veritabanı: Firebase Auth + Cloud Firestore
- Sunucu tarafı: Nuxt `server/api` (Nitro)
- Stil: düz CSS, bileşen başına `<style scoped>` (UI kütüphanesi yok)
- Font: Inter, görseller: placehold.co

## Özellikler

- Giriş, kayıt ve parola sıfırlama
- Arama katmanı ve menü paneli
- Kadın ve erkek kategori sayfaları (alt sekmeler, filtre, sonsuz kaydırma)
- Ürün detay sayfası (galeri, beden kılavuzu, stok bilgisi, mağaza penceresi)
- Sepet ve favoriler (giriş yapınca Firestore'da saklanır)
- Ödeme akışı: gönderi yöntemi, adres, ödeme yöntemi, sipariş özeti
- Sipariş alındı sayfası ve hesap sayfaları (siparişler, iadeler, bakiye, bilgilerim)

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

```bash
npm run dev
```

Geliştirme sunucusu `http://localhost:3000` adresinde açılır.

Tip denetimi:

```bash
npx nuxi typecheck
```

## Test için

Ödeme sayfasında deneme amacıyla `4242 4242 4242 4242` kart numarası kullanılabilir. Hiçbir ödeme alınmaz, kart bilgisi saklanmaz.

## Notlar

- Ürünler şu an dosyadan sunulur (`/api/urunler`).
- Mobil uyum ve gerçek ödeme entegrasyonu kapsam dışıdır.

## Geliştirme süreci

Proje önce bir sohbet asistanıyla adım adım kuruldu, sonrasında Claude Code ile proje klasöründe geliştirildi (tip denetimi, hata düzeltmeleri, belgeler). Değişiklikler `git` geçmişinde küçük commit'lerle izlenebilir.