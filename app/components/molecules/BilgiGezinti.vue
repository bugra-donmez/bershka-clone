<script setup lang="ts">
import type { BilgiBaglanti } from '~/types/bilgi'

defineProps<{ baglantilar: BilgiBaglanti[] }>()
</script>

<template>
  <nav class="gezinti" aria-label="Bilgilendirme sayfaları">
    <NuxtLink v-for="b in baglantilar" :key="b.yol" :to="b.yol">{{ b.ad }}</NuxtLink>
  </nav>
</template>

<style scoped>
.gezinti {
  display: flex;
  flex-direction: column;
}

a {
  padding: var(--bosluk-10) 0;
  font-size: var(--yazi-orta);
  color: var(--renk-yazi-soluk);
  text-decoration: none;
}

a:hover {
  color: var(--renk-ana);
}

a.router-link-exact-active {
  font-weight: 700;
  color: var(--renk-ana);
}
</style>
