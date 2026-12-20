<script setup lang="ts">
defineProps<{ renk?: string; boyut?: number }>()
</script>

<template>
  <svg :width="boyut ?? 20" :height="boyut ?? 20" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="7" cy="8" r="4.5" :style="{ fill: renk ?? 'var(--renk-mavi)' }" />
    <circle cx="18" cy="14" r="3.5" :style="{ fill: renk ?? 'var(--renk-mavi)' }" />
    <circle cx="7" cy="19" r="2.5" :style="{ fill: renk ?? 'var(--renk-mavi)' }" />
  </svg>
</template>