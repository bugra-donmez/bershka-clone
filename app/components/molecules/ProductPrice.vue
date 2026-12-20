<script setup lang="ts">
withDefaults(
  defineProps<{
    fiyat: number
    eskiFiyat?: number
    boyut?: 'orta' | 'normal'
    tukendi?: boolean
  }>(),
  { boyut: 'orta', tukendi: false },
)
</script>

<template>
  <div class="product-price">
    <BasePrice :deger="fiyat" :boyut="boyut" :indirim="!!eskiFiyat" :tukendi="tukendi && !eskiFiyat" />
    <BasePrice v-if="eskiFiyat" :deger="eskiFiyat" variant="eski" />
    <slot />
  </div>
</template>
