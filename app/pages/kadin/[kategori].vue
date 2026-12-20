<script setup lang="ts">
const route = useRoute()
const { data: urunler } = await useUrunler()

useSeoMeta({
  title: () => menuBaslikBul('kadin', route.params.kategori as string),
  description: () => `Kadın giyimde ${menuBaslikBul('kadin', route.params.kategori as string).toLocaleLowerCase('tr')} ürünleri.`
})
</script>

<template>
  <KategoriSayfasi cinsiyet="kadin" :slug="route.params.kategori as string" :urunler="urunler ?? []" />
</template>
