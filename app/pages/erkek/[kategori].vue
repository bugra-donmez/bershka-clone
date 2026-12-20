<script setup lang="ts">
const route = useRoute()
const { data: urunler } = await useUrunler()
</script>

<template>
  <KategoriSayfasi cinsiyet="erkek" :slug="route.params.kategori as string" :urunler="urunler ?? []" />
</template>
