<script setup lang="ts">
const katalog = useKatalogStore()
const { data: kampanyalar, pending, error, refresh } = await useAsyncData('kampanyalar', () => katalog.kampanyalariGetir())

useSayfaSeo({
  baslik: 'Kampanyalar',
  aciklama: 'Güncel ve geçmiş kampanyalar.'
})
</script>

<template>
  <div>
    <h1>KAMPANYALAR</h1>

    <div v-if="pending" class="yukleniyor">
      <BaseSpinner />
    </div>

    <DurumKutusu
      v-else-if="error"
      hata
      baslik="KAMPANYALAR YÜKLENEMEDİ"
      :aciklama="error.statusMessage || 'Bir sorun oluştu. Lütfen tekrar dene.'"
      dugme="TEKRAR DENE"
      @eylem="refresh()"
    />

    <DurumKutusu v-else-if="!kampanyalar || kampanyalar.length === 0" baslik="ŞU AN KAMPANYA YOK" />

    <div v-else class="izgara">
      <KampanyaKarti v-for="k in kampanyalar" :key="k.id" :kampanya="k" />
    </div>
  </div>
</template>

<style scoped>
h1 {
  margin: 0 0 var(--bosluk-l);
  font-size: var(--yazi-buyuk);
  font-weight: 700;
}

.izgara {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--bosluk-xl) var(--bosluk-l);
}

.yukleniyor {
  display: flex;
  justify-content: center;
  padding: 64px 0;
}
</style>
