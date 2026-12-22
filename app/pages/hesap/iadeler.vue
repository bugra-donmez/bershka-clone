<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'giris-gerekli' })

const kullanici = useKullaniciStore()
const siparisStore = useSiparisStore()

const yuklemeHata = ref(false)

async function siparisleriYukle() {
  yuklemeHata.value = false
  try {
    await siparisStore.siparisleriGetir()
  } catch (e: unknown) {
    console.error('İadeler yüklenemedi:', e)
    yuklemeHata.value = true
  }
}

watch(
  () => kullanici.kullanici,
  (k) => {
    if (k) siparisleriYukle()
  },
  { immediate: true }
)

const liste = computed(() =>
  siparisStore.siparisler
    .filter(s => s.durum === 'İade edildi')
    .sort((a, b) => (b.iadeTarihi ?? '').localeCompare(a.iadeTarihi ?? ''))
)

function tarihYaz(iso?: string) {
  return iso ? new Date(iso).toLocaleString('tr-TR', { dateStyle: 'medium', timeStyle: 'short' }) : ''
}

useSayfaSeo({
  baslik: 'İadelerim',
  aciklama: 'İade ettiğin siparişler.',
  gizli: true
})
</script>

<template>
  <div>
    <h2>ONLİNE İADELER</h2>

    <div v-if="siparisStore.yukleniyor" class="soluk">
      <BaseSpinner />
    </div>

    <DurumKutusu
      v-else-if="yuklemeHata"
      hata
      baslik="İADELERİN YÜKLENEMEDİ"
      aciklama="Bir sorun oluştu. Lütfen tekrar dene."
      dugme="TEKRAR DENE"
      @eylem="siparisleriYukle()"
    />

    <div v-else-if="liste.length === 0" class="bos">
      <h3>ONLİNE İADE TALEBİN YOK</h3>
      <p>Online iade talebini bir online alışveriş özetinden gerçekleştirebilirsin</p>
    </div>

    <div v-else class="liste">
      <OrderCard
        v-for="s in liste"
        :key="s.id"
        :baslik="`İADE TARİHİ: ${tarihYaz(s.iadeTarihi)}`"
        :durum="s.durum.toLocaleUpperCase('tr')"
        :no="s.id"
        :toplam="fiyatYaz(s.toplam)"
      >
        <OrderLineItem
          v-for="(u, i) in s.urunler"
          :key="i"
          :gorsel="u.gorsel"
          :ad="u.ad"
          :beden="u.beden"
          :renk="u.renk"
          :adet="u.adet"
        />

        <template #islemler>
          <NuxtLink :to="`/siparis-alindi/${s.id}`">DETAY</NuxtLink>
        </template>
      </OrderCard>
    </div>
  </div>
</template>

<style scoped>
h2 {
  margin: 8px 0 0;
  font-size: 16px;
  font-weight: 700;
}

.soluk {
  display: flex;
  justify-content: center;
  margin-top: 40px;
  color: var(--renk-soluk);
}

.bos {
  max-width: 280px;
  margin: 70px auto 0;
  text-align: center;
}

.bos h3 {
  margin: 0 0 8px;
  font-size: 16px;
  font-weight: 700;
}

.bos p {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
}

.liste {
  margin-top: 28px;
}

.liste a {
  font-size: 11px;
  font-weight: 700;
  color: #000;
}

@media (max-width: 1023px) {
  .bos {
    margin-top: var(--bosluk-xl);
  }

  .liste a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 44px;
    min-height: 44px;
  }
}
</style>
