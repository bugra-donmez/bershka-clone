<script setup lang="ts">
const route = useRoute()
const { data: urunler } = await useUrunler()
</script>

<template>
  <KategoriSayfasi cinsiyet="kadin" :slug="route.params.kategori as string" :urunler="urunler ?? []" />
</template>
