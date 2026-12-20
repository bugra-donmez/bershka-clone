<script setup lang="ts">
withDefaults(defineProps<{ src: string; alt?: string; blok?: boolean; zemin?: boolean }>(), {
  alt: '',
  blok: false,
  zemin: false,
})
</script>

<template>
  <img
    class="base-image"
    :class="{ 'base-image--blok': blok, 'base-image--zemin': zemin }"
    :src="src"
    :alt="alt"
  />
</template>

<style scoped>
.base-image {
  object-fit: cover;
}

.base-image--blok {
  display: block;
}

.base-image--zemin {
  background: var(--renk-gorsel-zemin);
}
</style>
