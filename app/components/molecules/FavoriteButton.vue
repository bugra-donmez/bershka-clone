<script setup lang="ts">
withDefaults(defineProps<{ aktif: boolean; boyut?: number }>(), { boyut: 18 })
</script>

<template>
  <button type="button" :aria-label="aktif ? 'Favorilerden çıkar' : 'Favorilere ekle'">
    <svg
      :width="boyut"
      :height="boyut"
      viewBox="0 0 24 24"
      :fill="aktif ? 'currentColor' : 'none'"
      stroke="currentColor"
      stroke-width="2"
      aria-hidden="true"
    >
      <path d="M6 3h12v18l-6-4-6 4z" />
    </svg>
  </button>
</template>
