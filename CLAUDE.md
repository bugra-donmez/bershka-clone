# Bershka Klon Projesi

Hocanın gereksinimleri GEREKSINIMLER.md içindedir ve geçerlidir. CLAUDE.md ile çelişirse belgeye uyulur. Faz raporunda ilgili madde numaraları (S3, P24 gibi) yazılır.

Bershka e-ticaret sitesinin ders projesi olarak yapılan, görünümü ve akışı orijinaline birebir yakın bir klonu. Kapsam: ürün keşfinden ödeme adımlarına ve sipariş takibine kadar çalışan bir site. Gerçek ödeme alınmaz.

## Teknoloji

- Nuxt 3 (future.compatibilityVersion: 4 ile app/ dizin yapısı; `package.json`: `nuxt ^3.21.11`), TypeScript, Vue 3 (`<script setup>`). Hocanın belgesi Nuxt 3 ister; kaynak dosyalar `app/` altındadır. Kök `tsconfig.json` Nuxt 3 biçimindedir (`extends ./.nuxt/tsconfig.json`).
- Durum yönetimi: Pinia + pinia-plugin-persistedstate
- Kimlik doğrulama ve veritabanı: Firebase Auth + Cloud Firestore
- Sunucu tarafı: site ürün verisini `server-api/` altındaki Express 5 + TypeScript API'den okur (yerel JSON, `npm run api`, port `API_PORT`, varsayılan 3001; adres `runtimeConfig.public.apiBase` / `NUXT_PUBLIC_API_BASE`). Nuxt `server/` (Nitro) klasörü yoktur, silindi (Faz E3). Güncel stok (sipariş/iade) Firestore `stoklar` koleksiyonunda.
- Stil: düz CSS, bileşen başına `<style scoped>`. UI kütüphanesi kullanılmaz.
- Font: sistem yazı tipi yığını (`--font-ana`: Helvetica Neue, Helvetica, Arial). Yazı tipi dosyası ya da yeni dış bağlantı eklenmez (Bershka'nın Whyte fontu lisanslıdır).
- Görseller: `public/gorseller/` altındaki telifsiz fotoğraflar (adres: `/gorseller/<klasör>/<dosya>`). Telifli görsel (Bershka'nınkiler dahil) kullanılmaz.

Kapsam dışı: gerçek ödeme entegrasyonu.

Duyarlılık (mobil, tablet, masaüstü) kapsamdadır; yol haritasında sırası gelince yapılır.

## Komutlar

- `npm run dev` (= `npm start`, `npm run dev:tum`): Nuxt (`localhost:3000`) ve API (`localhost:3001`) birlikte. `npm run dev:nuxt`: yalnızca Nuxt. `npm install` sonrası `scripts/env-hazirla.mjs`, `.env` yoksa `.env.example`'ı kopyalar.
- `npx nuxi prepare`: Nuxt tiplerini ve bileşen listesini yeniler. Yeni dosya veya klasör eklendikten sonra çalıştırılır.
- `npx nuxi typecheck`: tip denetimi
- `npm run api`: yalnızca Express API (`localhost:3001`). `npm run api:veri`: JSON verisini yeniden üretir. `npm run api:kontrol`: uç nokta denetimi. `npm run typecheck:api`: API tip denetimi.

## Klasör yapısı

- `app/pages`: sayfalar. `kadin/` ve `erkek/` (ana sayfa + `[kategori]`), `urun/[id]`, `hesap/` (index, siparislerim, iadeler, bakiye, yorumlarim, adreslerim, bilgilerim), `odeme`, `siparis-alindi/[id]`, `sepet`, `favoriler`, `giris`, `kayit`, `urunler`, `arama` (`?q=`, `?sayfa=`), `markalar`, `marka/[slug]` (`?sayfa=`, `?siralama=`), `kampanyalar`, `admin/tohumla`, bilgilendirme sayfaları (`hakkimizda`, `sss`, `iletisim`, `gizlilik`, `iade-kosullari`, `kullanim-kosullari`).
- `app/error.vue`: 404 ve genel hata sayfası (default layout içinde, "Ana sayfaya dön" ile `clearError`).
- `app/layouts` (şablonlar): `default.vue`, `odeme.vue`, `auth.vue`, `account.vue`. `default`, `auth` ve `account` `AppShell` organizmasını kullanır; `odeme` sade kendi çerçevesidir. Layout'ta store, script ve veri yoktur.
- `app/components/atoms`, `molecules`, `organisms`: katman klasörleri (`Base` önekli atomlar; bkz. Atomic Design).
- `app/middleware`: `giris-gerekli` (hesap/*, odeme, siparis-alindi/[id]; girişsizi /giris'e yollar), `misafir` (giris, kayit; girişliyi /hesap'a yollar), `sepet-dolu` (odeme; boş sepetle /sepet'e yollar). Yalnızca tarayıcıda çalışır, store'dan yalnızca okur, oturum/sepet hazır olana kadar en çok 5 sn bekler.
- `app/stores`: `kullanici`, `sepet`, `favori`, `siparis`, `odeme`, `adres`, `profil`, `arayuz`, `katalog` (kalıcı değil; Express API'den ürünler: `tumunuGetir`, `birGetir`, `idyeGoreBul`; sayfalar için durumsuz `aramaYap`, `markalariGetir`, `markaGetir`, `markaUrunleri`, `kampanyalariGetir`, `yorumlariGetir`), `yorum` (kalıcı değil; Firestore `yorumlar`: ürün yorumları, kullanıcının yorumları, ekle/güncelle/sil).
- `app/composables`: `sepete-ekle`, `odeme-toplam`, `useUrunler` (`await useUrunler()`; `katalog` store'u üzerinden `data`, `pending`, `error`, `refresh` döner), `useSayfaSeo` (başlık, açıklama, Open Graph; sayfalarda `useSeoMeta` doğrudan kullanılmaz), `useIstemciHazir` (hidrasyon), `useEscKapat`, `useSonsuzKaydirma`, `useDialogOdak` (pencere odak tuzağı, kaydırma kilidi, odağı geri verme).
- `app/types`: merkezi tipler (`atoms`, `filtre`, `urun`, `katalog`, `api`).
- `server-api`: Express API. `src/` (`app.ts` içinde `createApp()`, `index.ts` yalnızca dinler, `veri.ts`, `sorgu.ts`, `hata.ts`), `data/*.json` (üretilmiş veri, commit edilir), `scripts/veri-uret.ts` (deterministik üretim), `scripts/kontrol.ts` (kendi başlatıp kapanan uç nokta denetimi), ayrı `tsconfig.json`.
- `app/utils`: yardımcılar (`fiyat`, `arama`, `menu`, `alt-sekmeler`, `kategori-esleme` (ürün kategorisi olmayan menü/seçki slug'ı → kategori ya da "hepsi"), `olcu`, `renk`, `kart`, `teslimat`, `sehirler`, `oneri`, `stok`, `adres` (boş adres ve alan doğrulaması), `tohum-veri`, `hazir-bekle`: middleware'lerin ortak bekleme yardımcısı).
- `app/assets/css/main.css`: global tasarım değişkenleri.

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

### Geçiş durumu

Atomic Design geçişi tamamlandı: 17 atom, 27 molekül, 43 organizma, 4 layout. Veri çeken sayfalarda yükleme (`BaseSpinner`), hata ve boş durum (`DurumKutusu`) vardır. Ayrıntılı bileşen listesi README.md içindedir.

## Ekran sınırları (responsive)

Tüm `@media` sorguları tek sette kalır (CSS değişkeni `@media` içinde kullanılamaz, değerler aynen yazılır):

- mobil: `@media (max-width: 767px)`
- tablet: `@media (min-width: 768px) and (max-width: 1023px)`
- masaüstü: `@media (min-width: 1024px)`

Mobil + tablet birlikte gerekiyorsa `@media (max-width: 1023px)`. Başka px değeri (480, 600, 640, 900 vb.) kullanılmaz. Hamburger menü (`MobilMenu`, `arayuz.mobilMenuAcik`) ve küçük header 1023px ve altında çalışır; `--header-yukseklik` her ekranda 48px'tir. Dokunma hedefleri en az 44x44 px. `body` yatay taşmaz (`overflow-x: clip`). Masaüstü (≥1024px) görünümü değişmez.

## Veri modeli

- Her renk ayrı bir ilan kaydıdır. Aynı ürünün renkleri `model` alanıyla birbirine bağlanır ve `kardesler` listesinde yer alır.
- Ürüne ait her bilgi kayıtta durur: boylar, beden stoğu (`stok`), tükenen boylar, ölçü tablosu, bileşim, bakım, üretim yeri, model boyu, referans kodu.
- Sayfalar bu bilgileri hesaplamaz, yalnızca kayıttakini çizer. Bir alan yoksa ilgili bölüm sayfada gösterilmez.
- `stok` beden → adet haritasıdır. `tukenBedenler` kayda yazılmaz, okuma sırasında stoğu 0 olan bedenlerden türetilir.
- Sayfalar ürünleri Express API'den okur (`/api/urunler`, `katalog` store). API yanıtındaki `stok` başlangıç stok haritasıdır, `tukenBedenler` ondan türetilir. Firestore'da ürün koleksiyonu yoktur; yalnızca stok `stoklar` içindedir. `app/utils/tohum-veri.ts` `server-api/scripts/veri-uret.ts` tarafından kullanılır, silinmez. `/admin/tohumla` yalnızca "stoğu başa al" içerir, sayfa silinmez.

## Firestore

Koleksiyonlar: `sepetler`, `favoriler`, `adresler`, `profiller` (doküman adı kullanıcının uid'si), `siparisler` (`kullaniciId` alanına göre; sahibi yalnızca `durum` ve `iadeTarihi` alanlarını, yalnızca "Hazırlanıyor" → "İade edildi" yönünde değiştirebilir, silme kapalı), `yorumlar` (doküman adı `{uid}_{urunId}`, ürün başına tek yorum; okuma herkese açık, oluşturma/güncelleme yalnızca sahibi ve yalnızca `uid, urunId, puan, baslik, metin, yazar, tarih` alanlarıyla, silme yalnızca sahibi), `stoklar` (doküman adı `String(urunId)`, içerik `{ stok: { beden: adet } }`; okuma herkese açık, yazma giriş yapmış kullanıcı ve yalnızca `stok` alanı (map), silme yönetici; sipariş/iade transaction'ları dokümanı gerektiğinde katalogdaki başlangıç stoğundan oluşturur). Eski `urunler` koleksiyonu ve kuralı E3'te kaldırıldı. Güvenlik kuralları her kullanıcıyı yalnızca kendi verisine erişecek şekilde sınırlar. Yeni bir koleksiyon eklenirse kurallar da birlikte güncellenir.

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
- Bershka logosunu, ürün fotoğrafını, videosunu ya da metnini kopyalama. Telifli hiçbir görsel, video ya da logo kullanma.
- `.env` ve gizli anahtarları okuma; repoya ya da ajan bağlamına koyma.
- Açık `any` yazma.
- Gerçek ödeme, kargo ya da stok entegrasyonu ekleme.
- Tek seferde çok büyük değişiklik yapma; işi küçük, geri alınabilir fazlara böl.

## Çalışma kuralları

1. Bershka'nın görmediğin bir ekranını tahmin etme. Referans görüntü iste. Referans görüntüler `referans/` klasöründedir.
2. Büyük bir değişiklikten önce ne yapacağını kısaca açıkla, sonra uygula.
3. Her değişiklikten sonra tip denetimini çalıştır ve sonucu bildir. 
4. `.env` dosyasını okuma, düzenleme ve içeriğini yazma.
5. Kişisel bilgi (ad, e-posta, telefon, adres, kimlik) kullanma. Örnek veride uydurma değerler kullan.
6. Mevcut davranışı bozmadan ilerle. Değişiklikler küçük ve geri alınabilir olsun.
7. Git: `commit`, `push`, `switch`, `reset`, `clean`, `checkout`, `restore`, `stash` ve `rebase` komutlarını yalnızca kullanıcı çalıştırır. Sen çalıştırma. Yalnızca okuma komutları (`status`, `diff`, `log`) serbesttir.
8. Her faz sonunda `AI-LOG.md`'ye bir kayıt taslağı eklenir. "Elle düzeltme" alanını kullanıcı doldurur, uydurma.
9. Süreç sonlandırma komutları (`taskkill`, `Stop-Process`) çalıştırma. Geliştirme sunucusunu (`npm run dev`) kullanıcı açar.
10. Dosyaları yalnızca Edit/Write araçlarıyla düzenle. Python, sed ya da regex betiğiyle toplu düzenleme yapma.

## Durum

Tamamlananlar: giriş ve kayıt paneli, parola sıfırlama, arama katmanı, menü paneli, sepete eklendi paneli, ürün kartı, kategori sayfası (alt sekmeler, filtre, sonsuz kaydırma, görünüm düğmesi), ürün detay sayfası (galeri, beden kılavuzu, boylar, stok balonu, mağaza penceresi, bilgi panelleri), Firestore'a bağlı sepet, favori ve sipariş, ödeme akışı, sipariş alındı sayfası, hesap sayfaları, footer, ana sayfa, toplu iade.

Faz E1: `server-api/` altında bağımsız Express API var (12 GET uç noktası, filtre/sıralama/sayfalama, CORS yalnız `localhost` ve `127.0.0.1` (her port), `{ hata: { kod, mesaj } }` hata biçimi; 100 ürün, 10 kategori, 8 marka, 4 kampanya, 60 yorum, 8 mağaza). Faz E2a: site ürünleri Express API'den okuyor (`katalog` store, 5. Pinia store; `useUrunler`, `urun/[id]`, `CartAddedPanel`, `SearchOverlay` ona bağlı). Faz E2b: güncel stok Firestore `stoklar/{urunId}` dokümanlarında; `siparisVer` ve `iadeEt` transaction'ları bu dokümanları okuyup yazar (doküman yoksa katalogdaki başlangıç stoğundan oluşturulur). `katalog` store'u `stoklar` durumu, `stoklariGetir()` (yalnızca tarayıcı, mount sonrası), `stokGuncelle()` ve `guncelStok`/`guncelUrunler` getter'larını sunar; `useUrunler` ve `urun/[id]` güncel stokla birleştirilmiş ürün verir. `/admin/tohumla`ya "stoğu başa al" (`stoklar`, `writeBatch`) eklendi. Tarayıcıda ve Firebase'e yayınlanmış kurallarla denenmedi.

Stok Firestore `stoklar` altında beden → adet haritası olarak tutuluyor. `siparisVer` Firestore transaction'ı ile stok kontrol edip düşüyor ve siparişi aynı işlemde yazıyor. Tükenmiş ürün (tüm bedenler 0) kartta TÜKENDİ gösteriyor, ürün sayfasında GELİNCE HABER VER çıkıyor. Ürün yoksa ana sayfadaki "yeni gelenler" şeridi çizilmiyor.

Toplu iade tamam: `siparis` store'undaki `iadeEt` transaction'ı siparişin tamamını iade eder, stoğu geri yazar ve siparişi "İade edildi" yapar. Yalnızca "Hazırlanıyor" sipariş iade edilebilir (aksi hâlde `IadeYapilamaz`). Arayüz: `hesap/siparislerim`, `siparis-alindi/[id]`, `hesap/iadeler`. `firestore.rules` Firebase'e yayınlanmadıkça iade çalışmaz.

`pages/admin/tohumla.vue` silinmez: ilk ürünleri yazmak ve iade testi için stoğu başa almak üzere admin hesabıyla `/admin/tohumla` kullanılır.

## Bilinen sınırlar

- Stok düşme ve iade tarayıcıdan yazılır (sunucu doğrulaması yok). Ders projesi için kabul edildi.
- Siparişler hep "Hazırlanıyor" kalır; durum başka bir aşamaya ilerlemez, tek geçiş iadedir.
- GELİNCE HABER VER hiçbir yere kaydedilmez.
- `stoklar` kuralı, giriş yapmış her kullanıcının herhangi bir ürünün stok haritasını yazmasına izin verir (değer doğrulaması yok). `firestore.rules` yayınlanmadıkça sipariş/iade çalışmaz; stok okunamazsa site başlangıç stoğunu gösterir.
- E2b öncesi eski `urunler` koleksiyonunda düşülen stok `stoklar`a taşınmadı (koleksiyon ve kuralı E3'te kaldırıldı); eski siparişin iadesi, `stoklar` dokümanı yoksa başlangıç stoğunun üstüne adet ekler.

## Yol haritası

Sırayla:

0. [x] **Nuxt 4 → Nuxt 3 geçişi (Faz N1):** `nuxt ^3.21.11`, `future.compatibilityVersion: 4`.
1. [x] **Atomic Design:** tamamlandı (şu an 17 atom, 27 molekül, 43 organizma, 4 layout). Faz S1'de `BaseTextarea` 15., Faz N2d'de `BaseSpinner` 16. atom oldu.
2. **TypeScript temizliği:** `catch` içinde `any` yerine `unknown`; merkezi `types/` içinde en az 12 tip.
3. **Nuxt gereksinimleri:** [x] `routeRules` ile SSR 6 / SSG 4 / CSR 2, `useSeoMeta`, `error.vue`, sayfa geçişi (Faz N2a tamam), 7 composable (Faz S4'te `useDialogOdak` ile 8), Open Graph, hidrasyon düzeltmesi (Faz N2b tamam), 3 route middleware (Faz N2c tamam), yükleme/hata/boş durum ve `BaseSpinner` (Faz N2d tamam).
4. **Veri katmanı:** [x] Faz E1: Express API ve yerel JSON hazır (12 GET uç noktası, 100 ürün/10 kategori/8 marka). [x] Faz E2a: site ürün okumasını Express API'ye ve `katalog` store'una bağladı. [x] Faz E2b: stok Firestore `stoklar` koleksiyonunda (100 ürüne yayıldı). [x] Faz E3: eski `urunler` kuralı ve tohumlama kodu kaldırıldı; eski Nitro `server/` klasörü silindi.
5. **Eksik sayfalar:** [x] Faz S2: arama sonuçları (`/arama`), `/markalar`, `/marka/[slug]`, `/kampanyalar` (kampanya verisi ürün listesi içermediği için `/kampanya/[slug]` yok). [x] Faz S3a: ürün yorumları (ürün sayfasında liste ve yazma) ve `/hesap/yorumlarim`; footer'a MARKALAR ve KAMPANYALAR. [x] Faz S3b: `/hesap/adreslerim` (liste, ekle, düzenle, sil) ve erişilebilir adres penceresi (`AdresPenceresi`). [x] Faz S4: hızlı ürün önizleme (`UrunOnizlemePenceresi`, kartta göz düğmesi, `onizle` olayı) ve mini sepet (`MiniSepet`, header'daki sepet düğmesi); `arayuz` store'u `onizlemeUrunId` ve `miniSepet` tutar. Önizleme düğmesi yalnızca `@onizle` bağlı kartlarda görünür; `favoriler`, `urunler` ve `urun/[id]` sayfaları S4b'de bağlandı.
6. [x] **Responsive:** mobil, tablet, masaüstü (tarayıcıda denenmedi). [x] Faz R1: ortak ekran sınırları, `MobilMenu` hamburger menüsü, küçük ekran header/footer, yatay taşma önleme. [x] Faz R2a: liste sayfaları (ortak `.kart-izgarasi` sınıfı: mobil 2, tablet 3 sütun), ürün kartı dokunma hedefleri, `MobilFiltrePaneli` (`arayuz.filtrePaneliAcik`). [x] Faz R2b: ürün sayfası, ana sayfalar (`/`, `/kadin`, `/erkek`) ve kampanya sütunları (mobil 1, tablet 2). [x] Faz R3: sepet, ödeme, hesap, giriş/kayıt, bilgi sayfaları ve hata sayfası.
7. **Bershka'ya görsel yaklaştırma:** font, yazı boyutları, boşluklar ve renkler (ölçüler referans görüntülerden veya geliştirici araçlarından alınır). Görseller yer tutucu ya da telifsizdir; telifli görsel kullanılmaz. [x] Faz G1: header ve ana sayfalar (`/`, `/kadin`, `/erkek`) masaüstü ölçüleri, görselli `HeroBanner` slaytı (tarayıcıda denenmedi). [x] Faz G2: menü paneli, sepet (boş ve dolu) ve ürün sayfası bilgi kartı masaüstü ölçüleri; menü adları uydurma, slug'lar aynı (tarayıcıda denenmedi). [x] Faz C1: program/koleksiyon, marka, kişi ve karakter adları ile bunlardan türeyen slug'lar nötr adlarla değiştirildi (site adı "BERSHKA" kalır), Google Fonts bağlantısı kaldırıldı (tarayıcıda denenmedi). [x] Faz I2: placehold.co adresleri `public/gorseller/` altındaki telifsiz fotoğraflarla değiştirildi; ürün görselleri `veri-uret.ts` içindeki (kategori, cinsiyet, ad) kuralıyla atanır, ürün başına 1-2 görsel vardır (tarayıcıda denenmedi). [x] Faz D1c: ürün sayfasında kayan galeri bandı (`GaleriBandi` molekülü), `.odak-grubu` hover odağı, `nitro.prerender.crawlLinks: false` ile `nuxi generate` (tarayıcıda denenmedi). Yorum bölümü V7, P4, P17 gereği durur. [x] Faz D1d: galeri düğmeleri bandın alt ortasında; tam ekran görüntüleyici `TamEkranGaleri` organizması (görsel ekranı kaplar, sol altta küçük görseller, `useDialogOdak`) (tarayıcıda denenmedi). [x] Faz D1e: `#`'e giden ve işlevsiz bağlantılar mevcut sayfalara bağlandı; `BaseLink` artık `to` verilirse bağlantı, verilmezse düz yazıdır (tarayıcıda denenmedi). [x] Faz D1f: boş menü, seçki ve alt sekme sayfaları dolduruldu (`utils/kategori-esleme.ts`; ürün bulamayan sekme sayfanın tüm ürünlerini gösterir) (tarayıcıda denenmedi).
8. **Teslim:** README, AI-LOG, en az 50 commit, temiz `npm install` denemesi, demo videosu, kısa rapor, depo erişimi. [x] Faz D1b: tek komutla çalıştırma, `.env` hazırlama, Firebase'siz açılış, CORS, tüm sayfalara `routeRules`, README ve AI-LOG (temiz kurulum ve tarayıcıda denenmedi).
