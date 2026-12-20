<script setup lang="ts">
import type { BaseOverlayKonum, BaseOverlayKoyuluk } from '~/types/atoms'

withDefaults(defineProps<{ konum?: BaseOverlayKonum; koyuluk?: BaseOverlayKoyuluk }>(), {
  konum: 'sag',
  koyuluk: '20',
})
</script>

<template>
  <div class="base-overlay" :class="[`base-overlay--${konum}`, `base-overlay--koyuluk-${koyuluk}`]">
    <slot />
  </div>
</template>

<style scoped>
.base-overlay {
  position: fixed;
  inset: 0;
  display: flex;
  backdrop-filter: blur(20px);
}

/* Sağdan açılan yan panel */
.base-overlay--sag {
  z-index: var(--z-panel);
  justify-content: flex-end;
}

/* Ortada açılan pencere */
.base-overlay--orta {
  z-index: var(--z-modal);
  align-items: center;
  justify-content: center;
}

.base-overlay--koyuluk-10 {
  background: var(--renk-perde-10);
}

.base-overlay--koyuluk-15 {
  background: var(--renk-perde-15);
}

.base-overlay--koyuluk-20 {
  background: var(--renk-perde-20);
}
</style>
