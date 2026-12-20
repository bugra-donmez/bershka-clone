<script setup lang="ts">
const route = useRoute()

const tamGenislik = computed(
  () =>
    route.path === '/' ||
    route.path === '/sepet' ||
    route.path === '/favoriler' ||
    /^\/(kadin|erkek|urun|hesap)(\/|$)/.test(route.path)
)
</script>

<template>
  <main :class="{ tam: tamGenislik }">
    <slot />
  </main>
</template>

<style scoped>
main {
  padding: 24px;
}

main.tam {
  padding: 0;
}
</style>
