<script setup lang="ts">
import type { Urun } from '~/types/urun'

defineProps<{ baslik: string; urunler: Urun[] }>()

const arayuz = useArayuzStore()
</script>

<template>
  <section v-if="urunler.length" class="serit">
    <h2>{{ baslik }}</h2>

    <div class="kart-izgarasi odak-grubu">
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

/* Masaüstü: çerçevesiz kartlar açık gri, tam genişlik şeritte */
@media (min-width: 1024px) {
  h2 {
    margin: 80px 0 var(--bosluk-xl);
  }

  .kart-izgarasi {
    background: var(--renk-serit-zemin);
  }
}

@media (max-width: 1023px) {
  h2 {
    margin: var(--bosluk-xl) var(--bosluk-m) var(--bosluk-m);
  }
}
</style>