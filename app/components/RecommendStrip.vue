<script setup lang="ts">
import type { Urun } from '~/types/urun'

defineProps<{ baslik: string; urunler: Urun[] }>()
</script>

<template>
  <section v-if="urunler.length" class="serit">
    <h2>{{ baslik }}</h2>

    <div class="grid">
      <ProductCard v-for="u in urunler" :key="u.id" :urun="u" />
    </div>
  </section>
</template>

<style scoped>
h2 {
  margin: 64px 0 28px;
  font-size: 18px;
  font-weight: 700;
  text-align: center;
}

.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}
</style>