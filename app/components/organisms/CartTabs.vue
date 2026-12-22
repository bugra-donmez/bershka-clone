<script setup lang="ts">
const sepet = useSepetStore()
const favori = useFavoriStore()
const route = useRoute()

// Adetler tarayıcı deposundan gelir; mount olana kadar 0 kabul edilir (sunucu çizimiyle aynı olsun)
const istemciHazir = useIstemciHazir()
const sepetAdet = computed(() => (istemciHazir.value ? sepet.toplamAdet : 0))
const favoriAdet = computed(() => (istemciHazir.value ? favori.adet : 0))

const sepetYazi = computed(() => (sepetAdet.value > 0 ? `SEPET (${sepetAdet.value})` : 'SEPET'))
const favoriYazi = computed(() => (favoriAdet.value > 0 ? `FAVORİLER (${favoriAdet.value})` : 'FAVORİLER'))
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

@media (min-width: 1024px) {
  .sekmeler {
    gap: var(--bosluk-l);
    height: 71px;
    padding: 0 var(--bosluk-m);
  }

  a {
    display: flex;
    align-items: flex-end;
    padding: 0 0 var(--bosluk-14);
    font-size: var(--yazi-16);
  }
}

@media (max-width: 1023px) {
  .sekmeler {
    gap: var(--bosluk-l);
    padding: 0 var(--bosluk-m);
    overflow-x: auto;
    scrollbar-width: none;
  }

  a {
    flex: 0 0 auto;
    margin-bottom: 0;
    padding-top: var(--bosluk-l);
    white-space: nowrap;
  }
}
</style>