<script setup lang="ts">
import type { OdemeTuru } from '~/stores/odeme'

const odeme = useOdemeStore()

const yontemler: { tur: OdemeTuru; ad: string }[] = [
  { tur: 'kart', ad: 'BANKA/KREDİ KARTI' },
  { tur: 'giftcard', ad: 'GİFTCARD' },
  { tur: 'incard', ad: 'IN CARD' },
  { tur: 'troy', ad: 'TROY' }
]

function geri() {
  odeme.adim = 'gonderi'
}
</script>

<template>
  <CheckoutCardForm v-if="odeme.adim === 'kart'" />

  <div v-else class="ck-adim">
    <h1 class="ck-baslik">BİR ÖDEME YÖNTEMİ SEÇ</h1>

    <div class="izgara">
      <button
        v-for="y in yontemler"
        :key="y.tur"
        type="button"
        class="kutu"
        :class="{ secili: odeme.odemeTuru === y.tur }"
        @click="odeme.odemeTuru = y.tur"
      >
        <span>{{ y.ad }}</span>

        <svg v-if="y.tur === 'kart'" width="22" height="16" viewBox="0 0 24 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
          <rect x="1" y="2" width="22" height="14" />
          <path d="M1 7h22" stroke-width="3" />
        </svg>
        <svg v-else-if="y.tur === 'giftcard'" width="22" height="16" viewBox="0 0 24 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
          <rect x="1" y="2" width="22" height="14" />
          <path d="M12 2v14M1 9h22" />
        </svg>
        <span v-else class="rozet">{{ y.tur === 'incard' ? 'ITX' : 'troy' }}</span>
      </button>
    </div>

    <div class="ck-alt">
      <BaseButton variant="metin" @click="geri">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M20 12H4M10 6l-6 6 6 6" />
        </svg>
        GÖNDERİ YÖNTEMİNE DÖN
      </BaseButton>
      <BaseButton variant="devam" class="ck-sag" :disabled="!odeme.odemeTuru" @click="odeme.adim = 'kart'">DEVAM ET</BaseButton>
    </div>
  </div>
</template>

<style scoped>
.izgara {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.kutu {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 46px;
  padding: 0 14px;
  border: 1px solid var(--renk-kenar);
  background: #fff;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.3px;
  color: #000;
  cursor: pointer;
}

.kutu:hover {
  border-color: #999;
}

.kutu.secili {
  border-color: #000;
}

.rozet {
  padding: 1px 4px;
  border: 1px solid #000;
  font-size: 8px;
  font-weight: 700;
}
</style>