<script setup lang="ts">
const route = useRoute()
const { data: urunler, pending, error, refresh } = await useUrunler()

useSayfaSeo({
  baslik: () => menuBaslikBul('erkek', route.params.kategori as string),
  aciklama: () => `Erkek giyimde ${menuBaslikBul('erkek', route.params.kategori as string).toLocaleLowerCase('tr')} ürünleri.`
})
</script>

<template>
  <KategoriSayfasi
    cinsiyet="erkek"
    :slug="route.params.kategori as string"
    :urunler="urunler ?? []"
    :yukleniyor="pending"
    :hata="!!error"
    @tekrar="refresh()"
  />
</template>
