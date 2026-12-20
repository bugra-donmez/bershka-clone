<script setup lang="ts">
import type { BaseHeadingVariant } from '~/types/atoms'

withDefaults(defineProps<{ seviye?: 1 | 2 | 3 | 4; variant?: BaseHeadingVariant }>(), {
  seviye: 1,
  variant: 'odeme',
})
</script>

<template>
  <component :is="`h${seviye}`" class="base-heading" :class="`base-heading--${variant}`"><slot /></component>
</template>

<style scoped>
/* Ödeme adımlarının başlığı */
.base-heading--odeme {
  margin: 0 0 var(--bosluk-22);
  font-size: var(--yazi-16);
  font-weight: 700;
  letter-spacing: var(--harf-araligi-ince);
}
</style>
