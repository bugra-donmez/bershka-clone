<script setup lang="ts">
const sayfa = BILGI_SAYFALARI['sss']

useSayfaSeo({
  baslik: sayfa.baslik,
  aciklama: sayfa.aciklama
})
</script>

<template>
  <BilgiSayfasi :sayfa="sayfa" :baglantilar="BILGI_BAGLANTILARI" />
</template>
