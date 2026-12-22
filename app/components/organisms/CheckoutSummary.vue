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
          <BaseImage :src="k.urun.gorsel" :alt="k.urun.ad" zemin />
          <div>
            <BasePrice :deger="k.urun.fiyat * k.adet" etiket="p" />
            <p class="ad">{{ k.urun.ad.toLocaleUpperCase('tr') }}</p>
            <p class="alt-yazi">
              <span>{{ k.beden }}</span>
              {{ k.adet > 1 ? `${k.adet} ADET · ` : '' }}{{ k.renk.toLocaleUpperCase('tr') }}
            </p>
          </div>
        </div>
      </div>

      <div class="toplamlar">
        <SummaryRow etiket="ALT TOPLAM" :deger="fiyatYaz(alt)" />
        <SummaryRow
          v-if="kargoGoster"
          etiket="KARGO ÜCRETİ"
          :deger="kargo === 0 ? 'ÜCRETSİZ' : fiyatYaz(kargo)"
        />
        <SummaryRow buyuk etiket="TOPLAM" not="(KDV dahil)" :deger="fiyatYaz(toplam)" />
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
}

.kalem p {
  margin: 0 0 4px;
  font-size: 10px;
}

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

/* Küçük ekranda özet formun altında akar: yapışkan ve sabit yükseklik yok */
@media (max-width: 1023px) {
  .ozet {
    position: static;
    height: auto;
    width: min(520px, 100%);
    margin: 0 auto;
    padding: var(--bosluk-l) var(--bosluk-m);
  }

  .ust {
    overflow-y: visible;
  }

  .kalem > div {
    min-width: 0;
    overflow-wrap: anywhere;
  }
}

</style>