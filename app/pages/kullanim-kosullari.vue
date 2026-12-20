<script setup lang="ts">
const sayfa = BILGI_SAYFALARI['kullanim-kosullari']

useSayfaSeo({
  baslik: sayfa.baslik,
  aciklama: sayfa.aciklama
})
</script>

<template>
  <BilgiSayfasi :sayfa="sayfa" :baglantilar="BILGI_BAGLANTILARI" />
</template>
