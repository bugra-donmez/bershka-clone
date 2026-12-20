<script setup lang="ts">
import type { BasePriceBoyut, BasePriceVariant } from '~/types/atoms'

withDefaults(
  defineProps<{
    deger: number
    variant?: BasePriceVariant
    boyut?: BasePriceBoyut
    etiket?: 'span' | 'p' | 'b'
    indirim?: boolean
    tukendi?: boolean
  }>(),
  { variant: 'normal', boyut: 'miras', etiket: 'span', indirim: false, tukendi: false },
)
</script>

<template>
  <component
    :is="etiket"
    class="base-price"
    :class="[
      `base-price--${variant}`,
      `base-price--boyut-${boyut}`,
      { 'base-price--indirim': indirim, 'base-price--tukendi': tukendi },
    ]"
  >{{ fiyatYaz(deger) }}</component>
</template>

<style scoped>
.base-price--normal {
  font-weight: 700;
}

.base-price--boyut-orta {
  font-size: var(--yazi-orta);
}

.base-price--boyut-normal {
  font-size: var(--yazi-normal);
}

/* Eski (üstü çizili) fiyat */
.base-price--eski {
  font-size: var(--yazi-kucuk);
  color: var(--renk-pasif-koyu);
  text-decoration: line-through;
}

/* İndirimli güncel fiyat: kırmızı zeminli */
.base-price--indirim {
  padding: var(--bosluk-1) var(--bosluk-3);
  background: var(--renk-indirim);
  color: var(--renk-zemin);
}

/* Tükenmiş ürünün fiyatı */
.base-price--tukendi {
  color: var(--renk-hata);
  text-decoration: line-through;
}
</style>
