<script setup lang="ts">
import type { Urun } from '~/types/urun'

// Sayfalı ürün ızgarası: ProductCard'lar ve altında sayfa numaraları. Veri çekmez, yalnızca props ve emit.
defineProps<{ urunler: Urun[]; sayfa: number; toplamSayfa: number }>()

const emit = defineEmits<{ sayfaDegisti: [sayfa: number] }>()
</script>

<template>
  <section class="izgara-alan">
    <div class="izgara">
      <ProductCard v-for="u in urunler" :key="u.id" :urun="u" />
    </div>
    <SayfalamaKontrol :sayfa="sayfa" :toplam-sayfa="toplamSayfa" class="sayfalama" @degistir="emit('sayfaDegisti', $event)" />
  </section>
</template>

<style scoped>
.izgara {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}

.sayfalama {
  margin: var(--bosluk-xl) 0;
}
</style>
