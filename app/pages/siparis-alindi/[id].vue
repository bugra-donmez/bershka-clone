<script setup lang="ts">
import type { Siparis } from '~/stores/siparis'

definePageMeta({ layout: 'odeme' })

const kullaniciStore = useGirisGerekli()
const siparisStore = useSiparisStore()
const route = useRoute()

const siparis = ref<Siparis | null>(null)
const yuklendi = ref(false)
const hata = ref(false)

watch(
  () => kullaniciStore.kullanici,
  async (k) => {
    if (!k) return
    hata.value = false
    try {
      siparis.value = await siparisStore.tekSiparis(route.params.id as string)
    } catch (e) {
      console.error('Sipariş yüklenemedi:', e)
      hata.value = true
    } finally {
      yuklendi.value = true
    }
  },
  { immediate: true }
)
</script>

<template>
  <div class="sayfa">
    <p v-if="!yuklendi" class="soluk">Yükleniyor...</p>
    <p v-else-if="hata" class="soluk">Sipariş yüklenemedi.</p>
    <p v-else-if="!siparis" class="soluk">Sipariş bulunamadı.</p>

    <div v-else>
      <h1>SİPARİŞİN ALINDI</h1>
      <p class="no">Sipariş no: {{ siparis.id }}</p>

      <div v-for="(u, i) in siparis.urunler" :key="i" class="kalem">
        <img :src="u.gorsel" :alt="u.ad" />
        <div>
          <p class="ad">{{ u.ad.toLocaleUpperCase('tr') }}</p>
          <p class="alt">{{ u.beden }} · {{ u.renk.toLocaleUpperCase('tr') }} · {{ u.adet }} ADET</p>
        </div>
        <p class="fiyat">{{ fiyatYaz(u.fiyat * u.adet) }}</p>
      </div>

      <div class="toplamlar">
        <div v-if="siparis.altToplam !== undefined" class="satir">
          <span>ALT TOPLAM</span>
          <b>{{ fiyatYaz(siparis.altToplam) }}</b>
        </div>
        <div v-if="siparis.kargo !== undefined" class="satir">
          <span>KARGO ÜCRETİ</span>
          <b>{{ siparis.kargo === 0 ? 'ÜCRETSİZ' : fiyatYaz(siparis.kargo) }}</b>
        </div>
        <div class="satir buyuk">
          <span>TOPLAM</span>
          <b>{{ fiyatYaz(siparis.toplam) }}</b>
        </div>
      </div>

      <div v-if="siparis.teslimat" class="bilgi">
        <h2>{{ siparis.teslimat.baslik }}</h2>
        <p>{{ siparis.adres.adSoyad }}</p>
        <p>{{ siparis.adres.adres }}</p>
      </div>

      <div class="butonlar">
        <NuxtLink to="/siparislerim" class="beyaz">SİPARİŞLERİM</NuxtLink>
        <NuxtLink to="/" class="siyah">ALIŞVERİŞE DEVAM ET</NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sayfa {
  width: min(560px, calc(100% - 32px));
  margin: 0 auto;
  padding: 64px 0;
}

.soluk {
  font-size: 12px;
  color: #777;
}

h1 {
  margin: 0 0 8px;
  font-size: 20px;
  font-weight: 700;
}

.no {
  margin: 0 0 28px;
  font-size: 11px;
  color: #777;
}

.kalem {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 0;
  border-top: 1px solid var(--renk-kenar);
}

.kalem img {
  width: 56px;
  height: 78px;
  object-fit: cover;
  background: var(--renk-gorsel-zemin);
}

.kalem > div {
  flex: 1;
}

.kalem p {
  margin: 0;
  font-size: 11px;
}

.ad,
.fiyat {
  font-weight: 700;
}

.alt {
  margin-top: 4px !important;
  color: #777;
}

.toplamlar {
  padding: 16px 0;
  border-top: 1px solid var(--renk-kenar);
}

.satir {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 11px;
}

.satir.buyuk {
  margin-top: 12px;
  font-size: 14px;
  font-weight: 700;
}

.bilgi {
  padding: 16px 0;
  border-top: 1px solid var(--renk-kenar);
}

.bilgi h2 {
  margin: 0 0 6px;
  font-size: 11px;
  font-weight: 700;
}

.bilgi p {
  margin: 0 0 3px;
  font-size: 11px;
}

.butonlar {
  display: flex;
  gap: 12px;
  margin-top: 28px;
}

.siyah,
.beyaz {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  height: 44px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.3px;
  text-decoration: none;
}

.siyah {
  background: #000;
  color: #fff;
}

.beyaz {
  border: 1px solid #000;
  color: #000;
}
</style>