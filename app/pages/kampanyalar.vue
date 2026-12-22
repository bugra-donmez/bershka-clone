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

    <div v-else class="kart-izgarasi izgara">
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
  --kolon: 2;
  --izgara-sutun-bosluk: var(--bosluk-l);
  --izgara-satir-bosluk: var(--bosluk-xl);
}

.yukleniyor {
  display: flex;
  justify-content: center;
  padding: 64px 0;
}

/* Ortak .kart-izgarasi 2/3 sütun verir; kampanyalarda mobil 1, tablet 2 */
@media (min-width: 768px) and (max-width: 1023px) {
  .izgara {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 767px) {
  .izgara {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
