<script setup lang="ts">
const katalog = useKatalogStore()
const { data: markalar, pending, error, refresh } = await useAsyncData('markalar', () => katalog.markalariGetir())

useSayfaSeo({
  baslik: 'Markalar',
  aciklama: 'Sitedeki tüm markalara göz at ve markanın ürünlerini keşfet.'
})
</script>

<template>
  <div>
    <h1>MARKALAR</h1>

    <div v-if="pending" class="yukleniyor">
      <BaseSpinner />
    </div>

    <DurumKutusu
      v-else-if="error"
      hata
      baslik="MARKALAR YÜKLENEMEDİ"
      :aciklama="error.statusMessage || 'Bir sorun oluştu. Lütfen tekrar dene.'"
      dugme="TEKRAR DENE"
      @eylem="refresh()"
    />

    <DurumKutusu v-else-if="!markalar || markalar.length === 0" baslik="HENÜZ MARKA YOK" />

    <div v-else class="kart-izgarasi izgara odak-grubu">
      <MarkaKarti v-for="m in markalar" :key="m.slug" :marka="m" />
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
  --izgara-sutun-bosluk: var(--bosluk-l);
  --izgara-satir-bosluk: var(--bosluk-l);
}

.yukleniyor {
  display: flex;
  justify-content: center;
  padding: 64px 0;
}
</style>
