<script setup lang="ts">
// Ana sayfalardaki kategori kutusu: 4:5 görsel ve altında etiket
defineProps<{ ad: string; hedef: string; gorsel: string }>()
</script>

<template>
  <NuxtLink :to="hedef" class="kutu">
    <BaseImage :src="gorsel" alt="" blok zemin />
    <span>{{ ad }}</span>
  </NuxtLink>
</template>

<style scoped>
.kutu {
  display: block;
  min-width: 0;
  color: var(--renk-ana);
  text-decoration: none;
}

.kutu img {
  width: 100%;
  aspect-ratio: 4 / 5;
}

.kutu:hover img {
  opacity: 0.85;
}

.kutu span {
  display: block;
  padding: 0 var(--bosluk-5);
  font-size: var(--yazi-etiket);
  font-weight: 700;
  line-height: 28px;
}

@media (max-width: 1023px) {
  .kutu span {
    padding: var(--bosluk-6) var(--bosluk-s) var(--bosluk-12);
    font-size: var(--yazi-16);
    line-height: 1.25;
    overflow-wrap: anywhere;
  }
}
</style>
