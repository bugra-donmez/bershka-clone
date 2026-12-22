<script setup lang="ts">
import type { Kampanya } from '~/types/katalog'

// Kampanya listesindeki kart: görsel, başlık, açıklama, tarih aralığı. Yalnızca props.
// Kampanya verisi ürün listesi içermediği için kart bir sayfaya bağlanmaz.
const props = defineProps<{ kampanya: Kampanya }>()

// Tarih-only dizeler UTC olarak çözülür; sunucu ve tarayıcı aynı yazsın diye saat dilimi sabit
function tarihYaz(iso: string) {
  return new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}

const tarihler = computed(() => `${tarihYaz(props.kampanya.baslangic)} – ${tarihYaz(props.kampanya.bitis)}`)
const etiket = computed(() => (props.kampanya.cinsiyet === 'kadin' ? 'KADIN' : props.kampanya.cinsiyet === 'erkek' ? 'ERKEK' : ''))
</script>

<template>
  <article class="kampanya-karti">
    <BaseImage :src="kampanya.gorsel" :alt="kampanya.baslik" blok zemin class="gorsel" />
    <div class="metin">
      <BaseBadge v-if="etiket" variant="cerceveli">{{ etiket }}</BaseBadge>
      <h2>{{ kampanya.baslik.toLocaleUpperCase('tr') }}</h2>
      <p>{{ kampanya.aciklama }}</p>
      <time class="tarih">{{ tarihler }}</time>
    </div>
  </article>
</template>

<style scoped>
.kampanya-karti {
  display: flex;
  flex-direction: column;
  gap: var(--bosluk-12);
}

.gorsel {
  width: 100%;
  aspect-ratio: 12 / 5;
}

.metin {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--bosluk-6);
}

h2 {
  margin: 0;
  font-size: var(--yazi-buyuk);
  font-weight: 700;
}

p {
  margin: 0;
  font-size: var(--yazi-orta);
  color: var(--renk-yazi-soluk);
}

.tarih {
  font-size: var(--yazi-kucuk);
  letter-spacing: var(--harf-araligi-ince);
}

h2,
p {
  overflow-wrap: anywhere;
}

@media (max-width: 767px) {
  h2 {
    font-size: var(--yazi-normal);
  }
}
</style>
