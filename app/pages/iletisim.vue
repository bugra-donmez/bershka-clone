<script setup lang="ts">
const sayfa = BILGI_SAYFALARI.iletisim

useSeoMeta({
  title: `${sayfa.baslik} | Bershka Klon`,
  description: sayfa.aciklama
})
</script>

<template>
  <BilgiSayfasi :sayfa="sayfa" :baglantilar="BILGI_BAGLANTILARI">
    <IletisimFormu />
  </BilgiSayfasi>
</template>
