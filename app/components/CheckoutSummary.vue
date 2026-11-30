<script setup lang="ts">
const sepet = useSepetStore()
const odeme = useOdemeStore()
const { alt, kargo, toplam } = useOdemeToplam()

// Kargo ücreti ödeme adımından itibaren görünür
const kargoGoster = computed(() => odeme.adim === 'odeme' || odeme.adim === 'kart' || odeme.adim === 'ozet')
</script>

<template>
  <div class="sutun">
    <aside class="ozet">
      <div class="ust">
        <h2>SİPARİŞİN ÖZETİ ({{ sepet.toplamAdet }})</h2>

        <div v-for="k in sepet.liste" :key="k.anahtar" class="kalem">
          <img :src="k.urun.gorsel" :alt="k.urun.ad" />
          <div>
            <p class="fiyat">{{ fiyatYaz(k.urun.fiyat * k.adet) }}</p>
            <p class="ad">{{ k.urun.ad.toLocaleUpperCase('tr') }}</p>
            <p class="alt-yazi">
              <span>{{ k.beden }}</span>
              {{ k.adet > 1 ? `${k.adet} ADET · ` : '' }}{{ k.renk.toLocaleUpperCase('tr') }}
            </p>
          </div>
        </div>
      </div>

      <div class="toplamlar">
        <div class="satir">
          <span>ALT TOPLAM</span>
          <b>{{ fiyatYaz(alt) }}</b>
        </div>
        <div v-if="kargoGoster" class="satir">
          <span>KARGO ÜCRETİ</span>
          <b>{{ kargo === 0 ? 'ÜCRETSİZ' : fiyatYaz(kargo) }}</b>
        </div>
        <div class="satir buyuk">
          <span>TOPLAM <small>(KDV dahil)</small></span>
          <b>{{ fiyatYaz(toplam) }}</b>
        </div>
      </div>
    </aside>
  </div>
</template>

<style scoped>
.sutun {
  background: #f4f4f4;
}

.ozet {
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: calc(100vh - 36px);
  padding: 34px 16px 28px;
}

.ust {
  overflow-y: auto;
}

h2 {
  margin: 0 0 24px;
  font-size: 14px;
  font-weight: 700;
}

.kalem {
  display: flex;
  gap: 14px;
  margin-bottom: 16px;
}

.kalem img {
  flex: 0 0 56px;
  width: 56px;
  height: 78px;
  object-fit: cover;
  background: var(--renk-gorsel-zemin);
}

.kalem p {
  margin: 0 0 4px;
  font-size: 10px;
}

.kalem .fiyat,
.kalem .ad {
  font-weight: 700;
}

.kalem .alt-yazi {
  color: #777;
}

.alt-yazi span {
  margin-right: 8px;
  color: #000;
}

.satir {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  font-size: 10px;
}

.satir.buyuk {
  margin: 20px 0 0;
  font-size: 13px;
  font-weight: 700;
}

.satir.buyuk small {
  font-size: 10px;
  font-weight: 400;
  color: #777;
}

.satir b {
  font-weight: 700;
}
</style>