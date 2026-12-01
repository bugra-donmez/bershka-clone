<script setup lang="ts">
import type { Urun } from '~/types/urun'

const { data: urunler } = await useFetch<Urun[]>('/api/urunler')

const kategoriler = [
  { ad: 'CEKET', slug: 'ceket' },
  { ad: 'PANTOLON', slug: 'pantolon' },
  { ad: 'TİŞÖRT', slug: 'tisort' },
  { ad: 'MONT', slug: 'mont' },
  { ad: 'SWEATSHIRT', slug: 'sweatshirt' }
]

const email = ref('')
const aboneDurum = ref<'' | 'hata' | 'tamam'>('')

function aboneOl() {
  const gecerli = email.value.includes('@') && email.value.includes('.')
  aboneDurum.value = gecerli ? 'tamam' : 'hata'
}
</script>

<template>
  <div>
    <HeroBanner />

    <section class="kategoriler">
      <NuxtLink
        v-for="k in kategoriler"
        :key="k.slug"
        :to="`/urunler?kategori=${k.slug}`"
        class="kategori"
      >
        <img :src="`https://placehold.co/600x750/e5e5e5/000?text=${k.slug}`" :alt="k.ad" />
        <span>{{ k.ad }}</span>
      </NuxtLink>
    </section>

    <NuxtLink to="/urunler" class="promo">
      <img src="https://placehold.co/1600x700/555/fff?text=OZEL+FIYATLAR" alt="Özel fiyatlar" />
      <span class="etiket">ÖZEL FİYATLAR</span>
    </NuxtLink>

    <section v-if="urunler?.length" class="koyu">
      <ProductSlider baslik="YENİ GELENLER" :urunler="(urunler ?? []).slice(0, 10)" />
      <NuxtLink to="/urunler" class="koyu-buton">TÜM ÜRÜNLERİ GÖRÜNTÜLE</NuxtLink>
    </section>

    <section class="bulten">
      <h2>BÜLTENİMİZE ABONE OL</h2>
      <p>TRENDLER, KAMPANYALAR VE DİĞER FIRSATLAR HAKKINDA İLK HABERLERİ SEN AL!</p>

      <p v-if="aboneDurum === 'tamam'" class="tesekkur">Teşekkürler, abone oldun ✓</p>

      <form v-else @submit.prevent="aboneOl">
        <input v-model="email" type="text" placeholder="E-posta adresin" />
        <button type="submit">ABONE OL</button>
      </form>

      <p v-if="aboneDurum === 'hata'" class="hata">Geçerli bir e-posta adresi gir.</p>
    </section>
  </div>
</template>

<style scoped>
.kategoriler {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
}

.kategori {
  display: block;
  color: var(--renk-ana);
  text-decoration: none;
}

.kategori img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  display: block;
  background: var(--renk-gorsel-zemin);
}

.kategori span {
  display: block;
  padding: 6px 10px 8px;
  font-size: 18px;
  font-weight: 700;
}

.kategori:hover img {
  opacity: 0.85;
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
  object-fit: cover;
  display: block;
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

.bulten input {
  width: 280px;
  padding: 12px;
  border: 1px solid #000;
  font-size: 14px;
}

.bulten button {
  padding: 12px 24px;
  border: 1px solid #000;
  background: #fff;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.bulten button:hover {
  background: #000;
  color: #fff;
}

.tesekkur {
  font-weight: 700;
}

.hata {
  margin: 12px 0 0;
  font-size: 13px;
  color: var(--renk-hata);
}
</style>