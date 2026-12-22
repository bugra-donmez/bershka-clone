<script setup lang="ts">
import type { Marka } from '~/types/katalog'

// Marka listesindeki kart: logo, ad, kısa açıklama, ürün sayısı. Yalnızca props.
defineProps<{ marka: Marka }>()
</script>

<template>
  <NuxtLink :to="`/marka/${marka.slug}`" class="marka-karti">
    <BaseImage :src="marka.logo" :alt="marka.ad" blok zemin class="logo" />
    <h2>{{ marka.ad.toLocaleUpperCase('tr') }}</h2>
    <p>{{ marka.aciklama }}</p>
    <span class="sayi">{{ marka.urunSayisi }} ÜRÜN</span>
  </NuxtLink>
</template>

<style scoped>
.marka-karti {
  display: flex;
  flex-direction: column;
  gap: var(--bosluk-s);
  color: var(--renk-ana);
  text-decoration: none;
}

.logo {
  width: 100%;
  aspect-ratio: 5 / 2;
}

h2 {
  margin: var(--bosluk-s) 0 0;
  font-size: var(--yazi-16);
  font-weight: 700;
  letter-spacing: var(--harf-araligi-ince);
}

p {
  margin: 0;
  font-size: var(--yazi-orta);
  line-height: 1.5;
  color: var(--renk-yazi-soluk);
}

.sayi {
  font-size: var(--yazi-kucuk);
  letter-spacing: var(--harf-araligi-ince);
}

.marka-karti:hover h2 {
  text-decoration: underline;
}

h2,
p {
  overflow-wrap: anywhere;
}
</style>
