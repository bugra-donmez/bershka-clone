<script setup lang="ts">
const sepet = useSepetStore()
const favori = useFavoriStore()
const route = useRoute()

const sepetYazi = computed(() => (sepet.toplamAdet > 0 ? `SEPET (${sepet.toplamAdet})` : 'SEPET'))
const favoriYazi = computed(() => (favori.adet > 0 ? `FAVORİLER (${favori.adet})` : 'FAVORİLER'))
</script>

<template>
  <nav class="sekmeler">
    <NuxtLink to="/sepet" :class="{ aktif: route.path === '/sepet' }">{{ sepetYazi }}</NuxtLink>
    <NuxtLink to="/favoriler" :class="{ aktif: route.path === '/favoriler' }">{{ favoriYazi }}</NuxtLink>
  </nav>
</template>

<style scoped>
.sekmeler {
  display: flex;
  gap: 30px;
  padding: 0 20px;
  border-bottom: 1px solid var(--renk-kenar);
}

a {
  margin-bottom: -1px;
  padding: 40px 0 16px;
  border-bottom: 2px solid transparent;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.3px;
  color: #777;
  text-decoration: none;
}

a.aktif {
  border-bottom-color: #000;
  color: #000;
}
</style>