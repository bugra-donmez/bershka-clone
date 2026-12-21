<script setup lang="ts">
import type { Urun } from '~/types/urun'

defineProps<{ baslik: string; urunler: Urun[] }>()

const arayuz = useArayuzStore()
</script>

<template>
  <section v-if="urunler.length" class="serit">
    <h2>{{ baslik }}</h2>

    <div class="grid">
      <ProductCard v-for="u in urunler" :key="u.id" :urun="u" @onizle="arayuz.onizlemeAc" />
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