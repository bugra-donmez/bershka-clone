<script setup lang="ts">
const kullanici = useKullaniciStore()
const siparisStore = useSiparisStore()

watch(
  () => kullanici.kullanici,
  (k) => {
    if (k) siparisStore.siparisleriGetir()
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
</script>

<template>
  <div>
    <h2>ONLİNE İADELER</h2>

    <p v-if="siparisStore.yukleniyor" class="soluk">Yükleniyor...</p>

    <div v-else-if="liste.length === 0" class="bos">
      <h3>ONLİNE İADE TALEBİN YOK</h3>
      <p>Online iade talebini bir online alışveriş özetinden gerçekleştirebilirsin</p>
    </div>

    <div v-else class="liste">
      <article v-for="s in liste" :key="s.id" class="siparis">
        <div class="baslik">
          <span>İADE TARİHİ: {{ tarihYaz(s.iadeTarihi) }}</span>
          <b>{{ s.durum.toLocaleUpperCase('tr') }}</b>
        </div>
        <p class="no">Sipariş no: {{ s.id }}</p>

        <div class="urunler">
          <div v-for="(u, i) in s.urunler" :key="i" class="urun">
            <img :src="u.gorsel" :alt="u.ad" />
            <div>
              <p class="ad">{{ u.ad.toLocaleUpperCase('tr') }}</p>
              <p class="alt">{{ u.beden }} · {{ u.renk.toLocaleUpperCase('tr') }} · {{ u.adet }} ADET</p>
            </div>
          </div>
        </div>

        <div class="alt-satir">
          <b>{{ fiyatYaz(s.toplam) }}</b>
          <NuxtLink :to="`/siparis-alindi/${s.id}`">DETAY</NuxtLink>
        </div>
      </article>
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
  margin-top: 40px;
  font-size: 12px;
  color: #777;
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

.siparis {
  margin-bottom: 20px;
  padding: 18px;
  border: 1px solid var(--renk-kenar);
}

.baslik {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
}

.no {
  margin: 4px 0 14px;
  font-size: 11px;
  color: #777;
}

.urunler {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.urun {
  display: flex;
  gap: 12px;
}

.urun img {
  width: 48px;
  height: 66px;
  object-fit: cover;
  background: var(--renk-gorsel-zemin);
}

.urun p {
  margin: 0;
  font-size: 11px;
}

.ad {
  font-weight: 700;
}

.alt {
  margin-top: 4px !important;
  color: #777;
}

.alt-satir {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid var(--renk-kenar);
  font-size: 13px;
}

.alt-satir a {
  font-size: 11px;
  font-weight: 700;
  color: #000;
}
</style>
