<script setup lang="ts">
defineProps<{ adet: number }>()
</script>

<template>
  <NuxtLink to="/sepet">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
      <path d="M4 8h11v13H4z" />
      <path d="M15 12h5V3h-9v5" />
      <text
        v-if="adet > 0"
        x="9.5"
        y="17.5"
        text-anchor="middle"
        font-size="9"
        font-weight="700"
        fill="currentColor"
        stroke="none"
      >
        {{ adet }}
      </text>
    </svg>
    SEPET
  </NuxtLink>
</template>
