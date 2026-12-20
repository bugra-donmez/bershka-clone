<script setup lang="ts">
const route = useRoute()
const { data: urunler } = await useUrunler()

useSeoMeta({
  title: () => menuBaslikBul('erkek', route.params.kategori as string),
  description: () => `Erkek giyimde ${menuBaslikBul('erkek', route.params.kategori as string).toLocaleLowerCase('tr')} ürünleri.`
})
</script>

<template>
  <KategoriSayfasi cinsiyet="erkek" :slug="route.params.kategori as string" :urunler="urunler ?? []" />
</template>
