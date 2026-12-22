<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const bulunamadi = computed(() => props.error.statusCode === 404)
const baslik = computed(() => (bulunamadi.value ? 'SAYFA BULUNAMADI' : 'BİR HATA OLUŞTU'))
const mesaj = computed(() =>
  bulunamadi.value
    ? 'Aradığın sayfa taşınmış ya da hiç var olmamış olabilir.'
    : 'Beklenmeyen bir sorunla karşılaştık. Lütfen daha sonra tekrar dene.'
)

useSayfaSeo({ baslik: () => baslik.value.toLocaleLowerCase('tr'), gizli: true })

function anaSayfayaDon() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <NuxtLayout name="default">
    <section class="hata-sayfasi">
      <p class="hata-kodu">{{ error.statusCode }}</p>
      <h1>{{ baslik }}</h1>
      <p class="hata-mesaj">{{ mesaj }}</p>
      <BaseButton variant="devam" @click="anaSayfayaDon">ANA SAYFAYA DÖN</BaseButton>
    </section>
  </NuxtLayout>
</template>

<style scoped>
.hata-sayfasi {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 96px var(--bosluk-18);
  text-align: center;
}

.hata-kodu {
  margin: 0;
  font-size: 64px;
  font-weight: 700;
}

h1 {
  margin: var(--bosluk-12) 0;
  font-size: var(--yazi-buyuk);
  font-weight: 700;
}

.hata-mesaj {
  margin: 0 0 var(--bosluk-22);
  color: var(--renk-yazi-soluk);
}

@media (max-width: 767px) {
  .hata-sayfasi {
    padding: var(--bosluk-xl) 0;
    overflow-wrap: anywhere;
  }

  .hata-sayfasi .base-button {
    min-height: 44px;
  }
}
</style>
