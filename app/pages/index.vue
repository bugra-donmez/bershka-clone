<script setup lang="ts">
import type { HeroSlayt } from '~/types/anasayfa'

const { data: urunler, pending, error, refresh } = await useUrunler()

const kategoriler = [
  { ad: 'CEKET', slug: 'ceket' },
  { ad: 'PANTOLON', slug: 'pantolon' },
  { ad: 'TİŞÖRT', slug: 'tisort' },
  { ad: 'MONT', slug: 'mont' },
  { ad: 'SWEATSHIRT', slug: 'sweatshirt' }
]

// Düz renk yer tutucu (görsel üstünde yazı yok)
const duzGorsel = (boyut: string, renk: string) => `https://placehold.co/${boyut}/${renk}/${renk}?text=+`

const slaytlar: HeroSlayt[] = [
  { anahtar: 'yeni', baslik: 'YENİ SEZON', hedef: '/urunler', gorsel: duzGorsel('1848x724', '5d5a57') },
  { anahtar: 'kadin', baslik: 'KADIN SEÇKİSİ', hedef: '/kadin', gorsel: duzGorsel('1848x724', '9a8f86') },
  { anahtar: 'erkek', baslik: 'ERKEK SEÇKİSİ', hedef: '/erkek', gorsel: duzGorsel('1848x724', '4a515b') }
]

// Kutular siyah ve beyaz zemin dönüşümlü
const kutuGorsel = (i: number) => duzGorsel('600x750', i % 2 === 0 ? '111111' : 'f4f4f4')

const email = ref('')
const aboneDurum = ref<'' | 'hata' | 'tamam'>('')

function aboneOl() {
  const gecerli = email.value.includes('@') && email.value.includes('.')
  aboneDurum.value = gecerli ? 'tamam' : 'hata'
}

useSayfaSeo({
  baslik: 'Ana sayfa',
  aciklama: 'Kadın ve erkek giyiminde yeni gelenler, öne çıkan ürünler ve kampanyalar.'
})
</script>

<template>
  <div>
    <HeroBanner :slaytlar="slaytlar" />

    <section class="kategoriler">
      <KategoriKutusu
        v-for="(k, i) in kategoriler"
        :key="k.slug"
        :ad="k.ad"
        :hedef="`/urunler?kategori=${k.slug}`"
        :gorsel="kutuGorsel(i)"
      />
    </section>

    <NuxtLink to="/urunler" class="promo">
      <BaseImage src="https://placehold.co/1600x700/555/fff?text=OZEL+FIYATLAR" alt="Özel fiyatlar" blok />
      <span class="etiket">ÖZEL FİYATLAR</span>
    </NuxtLink>

    <section v-if="pending" class="koyu yukleniyor">
      <BaseSpinner />
    </section>

    <section v-else-if="error" class="koyu">
      <DurumKutusu
        hata
        baslik="YENİ GELENLER YÜKLENEMEDİ"
        aciklama="Bir sorun oluştu. Lütfen tekrar dene."
        dugme="TEKRAR DENE"
        @eylem="refresh()"
      />
    </section>

    <section v-else-if="urunler?.length" class="koyu">
      <ProductSlider baslik="YENİ GELENLER" :urunler="(urunler ?? []).slice(0, 10)" />
      <NuxtLink to="/urunler" class="koyu-buton">TÜM ÜRÜNLERİ GÖRÜNTÜLE</NuxtLink>
    </section>

    <section class="bulten">
      <h2>BÜLTENİMİZE ABONE OL</h2>
      <p>TRENDLER, KAMPANYALAR VE DİĞER FIRSATLAR HAKKINDA İLK HABERLERİ SEN AL!</p>

      <p v-if="aboneDurum === 'tamam'" class="tesekkur">Teşekkürler, abone oldun ✓</p>

      <form v-else @submit.prevent="aboneOl">
        <BaseInput v-model="email" variant="bulten" placeholder="E-posta adresin" />
        <BaseButton type="submit" variant="cerceveli">ABONE OL</BaseButton>
      </form>

      <BaseError v-if="aboneDurum === 'hata'" boyut="13" class="hata">Geçerli bir e-posta adresi gir.</BaseError>
    </section>
  </div>
</template>

<style scoped>
.kategoriler {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
}

.promo {
  position: relative;
  display: block;
  height: 60vh;
  min-height: 280px;
  overflow: hidden;
}

.promo img {
  width: 100%;
  height: 100%;
}

.etiket {
  position: absolute;
  left: 50%;
  bottom: 32px;
  transform: translateX(-50%);
  padding: 4px 10px;
  background: rgba(255, 255, 255, 0.85);
  color: #000;
  font-size: 28px;
  font-weight: 700;
  white-space: nowrap;
}

.koyu {
  padding: 32px;
  background: #000;
  color: #fff;
}

.koyu.yukleniyor {
  display: flex;
  justify-content: center;
  padding: 64px 32px;
}

.koyu :deep(h2) {
  font-size: 32px;
}

.koyu-buton {
  display: block;
  width: fit-content;
  margin: 32px auto 8px;
  padding: 12px 16px;
  border: 1px solid #fff;
  color: #fff;
  text-decoration: none;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.3px;
}

.koyu-buton:hover {
  background: #fff;
  color: #000;
}

.bulten {
  padding: 80px 24px;
  text-align: center;
}

.bulten h2 {
  margin: 0 0 12px;
  font-size: 40px;
  font-weight: 700;
}

.bulten p {
  margin: 0 0 24px;
  font-size: 16px;
}

.bulten form {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
}




.tesekkur {
  font-weight: 700;
}

.hata {
  margin: 12px 0 0;
}

@media (max-width: 1023px) {
  .kategoriler :deep(.kutu span) {
    padding: var(--bosluk-6) var(--bosluk-10) var(--bosluk-s);
    font-size: var(--yazi-normal);
  }

  .etiket {
    bottom: var(--bosluk-m);
    font-size: 22px;
  }

  .koyu {
    padding: var(--bosluk-l) var(--bosluk-m);
  }

  .koyu :deep(h2) {
    font-size: 22px;
  }

  .koyu-buton {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    margin-top: var(--bosluk-l);
  }

  .bulten {
    padding: 48px var(--bosluk-m);
  }

  .bulten h2 {
    font-size: 24px;
  }

  .bulten p {
    font-size: var(--yazi-normal);
  }

  .bulten form input,
  .bulten form button {
    min-height: 44px;
  }
}

@media (min-width: 768px) and (max-width: 1023px) {
  .kategoriler {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  /* 5 kutu 3+2 dizilir: sonuncusu iki sütunu doldurur */
  .kategoriler > :last-child:nth-child(3n + 2) {
    grid-column: span 2;
  }

  .kategoriler > :last-child:nth-child(3n + 2) :deep(img) {
    aspect-ratio: 8 / 5;
  }
}

@media (max-width: 767px) {
  .kategoriler {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  /* Tek kalan son kutu satırı doldurur */
  .kategoriler > :last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }

  .kategoriler > :last-child:nth-child(odd) :deep(img) {
    aspect-ratio: 8 / 5;
  }
}
</style>