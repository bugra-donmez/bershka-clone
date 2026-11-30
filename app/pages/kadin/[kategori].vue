<script setup lang="ts">
const route = useRoute()
</script>

<template>
  <KategoriSayfasi cinsiyet="kadin" :slug="route.params.kategori as string" /> 
</template>