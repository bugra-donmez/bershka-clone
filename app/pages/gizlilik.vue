<script setup lang="ts">
const sayfa = BILGI_SAYFALARI['gizlilik']

useSeoMeta({
  title: sayfa.baslik,
  description: sayfa.aciklama
})
</script>

<template>
  <BilgiSayfasi :sayfa="sayfa" :baglantilar="BILGI_BAGLANTILARI" />
</template>
