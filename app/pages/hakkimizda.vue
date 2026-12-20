<script setup lang="ts">
const sayfa = BILGI_SAYFALARI['hakkimizda']

useSeoMeta({
  title: `${sayfa.baslik} | Bershka Klon`,
  description: sayfa.aciklama
})
</script>

<template>
  <BilgiSayfasi :sayfa="sayfa" :baglantilar="BILGI_BAGLANTILARI" />
</template>
