<script setup lang="ts">
import { TESLIMAT_SECENEKLERI, kargoUcreti, teslimMetni } from '~/utils/teslimat'
import type { TeslimatAnahtari } from '~/utils/teslimat'

const odeme = useOdemeStore()
const sepet = useSepetStore()

const magazaAcik = ref(false)

const finderBaslik = computed(() => (odeme.yontem === 'nokta' ? 'TESLİMAT NOKTANI BUL' : 'MAĞAZANI BUL'))

function ucret(a: TeslimatAnahtari) {
  return kargoUcreti(a, sepet.toplamFiyat)
}

function ucretYaz(a: TeslimatAnahtari) {
  return ucret(a) === 0 ? 'ÜCRETSİZ' : fiyatYaz(ucret(a))
}

function sec(a: TeslimatAnahtari) {
  odeme.yontem = a
  odeme.magaza = null
}

function devam() {
  if (odeme.yontem === 'standart') odeme.adim = 'adres'
  else if (odeme.yontem) magazaAcik.value = true
}

function magazaSecildi(m: { ad: string; adres: string }) {
  odeme.magaza = m
  magazaAcik.value = false
  odeme.adim = 'odeme'
}
</script>

<template>
  <div class="ck-adim">
    <h1 class="ck-baslik">BİR GÖNDERİ YÖNTEMİ SEÇ</h1>

    <button
      v-for="s in TESLIMAT_SECENEKLERI"
      :key="s.anahtar"
      type="button"
      class="secenek"
      :class="{ secili: odeme.yontem === s.anahtar }"
      @click="sec(s.anahtar)"
    >
      <b class="ad">{{ s.baslik }}</b>
      <span>{{ teslimMetni(s) }}</span>
      <span v-if="s.not" class="not">{{ s.not }}</span>
      <b class="ucret" :class="{ yesil: ucret(s.anahtar) === 0 }">{{ ucretYaz(s.anahtar) }}</b>
    </button>

    <div class="ck-alt">
      <BaseButton variant="devam" class="ck-sag" :disabled="!odeme.yontem" @click="devam">DEVAM ET</BaseButton>
    </div>

    <StoreFinder :acik="magazaAcik" :baslik="finderBaslik" @kapat="magazaAcik = false" @sec="magazaSecildi" />
  </div>
</template>

<style scoped>
.secenek {
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 100%;
  margin-bottom: 8px;
  padding: 14px 14px 16px;
  border: 1px solid var(--renk-kenar);
  background: #fff;
  font-size: 11px;
  text-align: left;
  color: #000;
  cursor: pointer;
}

.secenek:hover {
  border-color: #999;
}

.secenek.secili {
  border-color: #000;
}

.ad {
  font-size: 11px;
}

.not {
  color: #777;
}

.ucret {
  margin-top: 4px;
  font-size: 13px;
}

.ucret.yesil {
  color: #0a8a5a;
}
</style>