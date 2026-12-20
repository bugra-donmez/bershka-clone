<script setup lang="ts">
const route = useRoute()
const { data: urunler } = await useUrunler()

useSayfaSeo({
  baslik: () => menuBaslikBul('kadin', route.params.kategori as string),
  aciklama: () => `Kadın giyimde ${menuBaslikBul('kadin', route.params.kategori as string).toLocaleLowerCase('tr')} ürünleri.`
})
</script>

<template>
  <KategoriSayfasi cinsiyet="kadin" :slug="route.params.kategori as string" :urunler="urunler ?? []" />
</template>
