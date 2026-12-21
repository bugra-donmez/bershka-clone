<script setup lang="ts">
// Yıldız gösterimi (yalnızca görüntü): 0-5 arası puanı, kesirli değer dahil, doldurulmuş yıldızlarla çizer.
const props = withDefaults(
  defineProps<{
    puan: number
    boyut?: 'kucuk' | 'normal' | 'buyuk'
  }>(),
  { boyut: 'normal' },
)

const dolu = computed(() => Math.min(5, Math.max(0, props.puan)) / 5 * 100)
const etiket = computed(() => `5 üzerinden ${(Math.round(props.puan * 10) / 10).toLocaleString('tr-TR')} puan`)
</script>

<template>
  <span class="base-rating" :class="`base-rating--${boyut}`" role="img" :aria-label="etiket">
    <span class="base-rating__bos" aria-hidden="true">★★★★★</span>
    <span class="base-rating__dolu" aria-hidden="true" :style="{ width: `${dolu}%` }">★★★★★</span>
  </span>
</template>

<style scoped>
.base-rating {
  position: relative;
  display: inline-block;
  line-height: 1;
  letter-spacing: var(--bosluk-1);
  white-space: nowrap;
}

.base-rating--kucuk {
  font-size: var(--yazi-kucuk);
}

.base-rating--normal {
  font-size: var(--yazi-16);
}

.base-rating--buyuk {
  font-size: var(--yazi-buyuk);
}

.base-rating__bos {
  color: var(--renk-kenar-koyu);
}

.base-rating__dolu {
  position: absolute;
  top: 0;
  left: 0;
  overflow: hidden;
  color: var(--renk-ana);
}
</style>
