<script setup lang="ts">
// `to` verilirse sayfa bağlantısı; verilmezse bağlantı değil, düz yazı (tıklanmaz, odaklanmaz)
defineProps<{ to?: string }>()
</script>

<template>
  <NuxtLink v-if="to" :to="to"><slot /></NuxtLink>
  <span v-else class="pasif"><slot /></span>
</template>

<style scoped>
.pasif {
  cursor: default;
}
</style>
