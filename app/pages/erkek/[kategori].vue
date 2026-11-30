<script setup lang="ts">
const route = useRoute()
</script>

<template>
  <KategoriSayfasi cinsiyet="erkek" :slug="route.params.kategori as string" />
</template>