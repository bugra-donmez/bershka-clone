<script setup lang="ts">
import type { Filtre } from '~/types/filtre'
import { renkKodu } from '~/utils/renk'

const props = defineProps<{
  filtre: Filtre
  tumRenkler: string[]
  tumBedenler: string[]
  sinirMin: number
  sinirMax: number
  musaitRenkler: Set<string>
  musaitBedenler: Set<string>
}>()

const emit = defineEmits<{ temizle: [] }>()

const renkAcik = ref(false)
const bedenAcik = ref(false)

// TEMİZLE sadece bir filtre seçiliyken etkin
const aktif = computed(() => {
  const f = props.filtre
  return (
    !!f.sirala ||
    f.renkler.length > 0 ||
    f.bedenler.length > 0 ||
    f.fiyatMin > props.sinirMin ||
    f.fiyatMax < props.sinirMax ||
    f.indirimli ||
    f.yeni
  )
})

function siralaSec(deger: 'artan' | 'azalan') {
  props.filtre.sirala = props.filtre.sirala === deger ? '' : deger
}

function listeDegistir(liste: string[], deger: string) {
  const sira = liste.indexOf(deger)
  if (sira > -1) liste.splice(sira, 1)
  else liste.push(deger)
}

// İki fiyat kolu birbirini geçemesin
function minDegis(e: Event) {
  const girdi = e.target as HTMLInputElement
  props.filtre.fiyatMin = Math.min(Number(girdi.value), props.filtre.fiyatMax)
  girdi.value = String(props.filtre.fiyatMin)
}

function maxDegis(e: Event) {
  const girdi = e.target as HTMLInputElement
  props.filtre.fiyatMax = Math.max(Number(girdi.value), props.filtre.fiyatMin)
  girdi.value = String(props.filtre.fiyatMax)
}

function tl(n: number) {
  return n.toLocaleString('tr-TR') + ' TL'
}
</script>

<template>
  <aside class="panel">
    <div class="bolum">
      <p class="baslik ust">SIRALA</p>
      <button
        type="button"
        class="secenek"
        :class="{ secili: filtre.sirala === 'artan' }"
        @click="siralaSec('artan')"
      >
        ARTAN FİYAT
      </button>
      <button
        type="button"
        class="secenek"
        :class="{ secili: filtre.sirala === 'azalan' }"
        @click="siralaSec('azalan')"
      >
        AZALAN FİYAT
      </button>
    </div>

    <div class="bolum">
      <button type="button" class="satir" @click="renkAcik = !renkAcik">
        <span class="baslik">RENK</span>
        <svg :class="{ acik: renkAcik }" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true">
          <path d="M5 9l7 7 7-7" />
        </svg>
      </button>
      <div v-if="renkAcik" class="renk-liste">
  <button
    v-for="r in tumRenkler"
    :key="r"
    type="button"
    class="renk-satir"
    :class="{
      secili: filtre.renkler.includes(r),
      pasif: !musaitRenkler.has(r) && !filtre.renkler.includes(r)
    }"
    :disabled="!musaitRenkler.has(r) && !filtre.renkler.includes(r)"
    @click="listeDegistir(filtre.renkler, r)"
  >
    <span class="ornek" :style="{ background: renkKodu(r) }" />
    {{ r.toLocaleUpperCase('tr') }}
  </button>
</div>
    </div>

    <div class="bolum">
      <button type="button" class="satir" @click="bedenAcik = !bedenAcik">
        <span class="baslik">BEDEN</span>
        <svg :class="{ acik: bedenAcik }" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true">
          <path d="M5 9l7 7 7-7" />
        </svg>
      </button>
     <div v-if="bedenAcik" class="beden-izgara">
  <button
    v-for="b in tumBedenler"
    :key="b"
    type="button"
    class="beden-kutu"
    :class="{
      secili: filtre.bedenler.includes(b),
      pasif: !musaitBedenler.has(b) && !filtre.bedenler.includes(b)
    }"
    :disabled="!musaitBedenler.has(b) && !filtre.bedenler.includes(b)"
    @click="listeDegistir(filtre.bedenler, b)"
  >
    {{ b }}
  </button>
</div>
    </div>

    <div class="bolum">
      <p class="baslik ust">FİYAT</p>

      <div class="aralik">
        <span class="cizgi" />
        <input
          type="range"
          :min="sinirMin"
          :max="sinirMax"
          step="1"
          :value="filtre.fiyatMin"
          aria-label="En düşük fiyat"
          @input="minDegis"
        />
        <input
          type="range"
          :min="sinirMin"
          :max="sinirMax"
          step="1"
          :value="filtre.fiyatMax"
          aria-label="En yüksek fiyat"
          @input="maxDegis"
        />
      </div>

      <div class="degerler">
        <span>{{ tl(filtre.fiyatMin) }}</span>
        <span>{{ tl(filtre.fiyatMax) }}</span>
      </div>
    </div>

    <label class="onay buyuk">
      <span class="baslik">İNDİRİMLİ</span>
      <input v-model="filtre.indirimli" class="kutu" type="checkbox" />
    </label>

    <label class="onay buyuk">
      <span>
        <span class="baslik">YENİ ÜRÜNLER</span>
        <span class="alt">En yeni ürünleri gör</span>
      </span>
      <input v-model="filtre.yeni" class="kutu" type="checkbox" />
    </label>

    <button type="button" class="temizle" :disabled="!aktif" @click="emit('temizle')">TEMİZLE</button>
  </aside>
</template>

<style scoped>
.panel {
  flex: 0 0 270px;
  position: sticky;
  top: var(--header-yukseklik);
  display: flex;
  flex-direction: column;
  height: calc(100vh - var(--header-yukseklik));
  overflow-y: auto;
  padding: 24px 26px 24px 36px;
}

.baslik {
  display: block;
  margin: 0;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.3px;
}

.baslik.ust {
  margin-bottom: 14px;
}

.bolum {
  margin-bottom: 8px;
}

.secenek {
  display: block;
  width: 100%;
  padding: 10px 0;
  border: none;
  background: none;
  font-size: 13px;
  letter-spacing: 0.3px;
  text-align: left;
  color: #777;
  cursor: pointer;
}

.secenek:hover,
.secenek.secili {
  color: #000;
}

.secenek.secili {
  font-weight: 700;
}

.satir {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 18px 0;
  border: none;
  background: none;
  color: #000;
  cursor: pointer;
}

.satir svg {
  transition: transform 0.15s;
}

.satir svg.acik {
  transform: rotate(180deg);
}

.liste {
  padding-bottom: 8px;
}

.onay {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 0;
  font-size: 13px;
  letter-spacing: 0.3px;
  cursor: pointer;
}

.onay.buyuk {
  margin-top: 16px;
  padding: 10px 0;
}

.alt {
  display: block;
  margin-top: 6px;
  font-size: 12px;
  color: #000;
}

.kutu {
  appearance: none;
  -webkit-appearance: none;
  flex: 0 0 auto;
  width: 20px;
  height: 20px;
  margin: 0;
  border: 1px solid #000;
  background: #fff;
  cursor: pointer;
}

.kutu:checked {
  background: #000;
  box-shadow: inset 0 0 0 3px #fff;
}

.aralik {
  position: relative;
  height: 16px;
  margin-top: 8px;
}

.cizgi {
  position: absolute;
  top: 7px;
  left: 4px;
  right: 4px;
  height: 1px;
  background: #000;
}

.aralik input {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 16px;
  margin: 0;
  background: transparent;
  pointer-events: none;
  appearance: none;
  -webkit-appearance: none;
}

.aralik input::-webkit-slider-runnable-track {
  height: 16px;
  background: transparent;
}

.aralik input::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 8px;
  height: 8px;
  margin-top: 4px;
  border: none;
  border-radius: 0;
  background: #000;
  pointer-events: auto;
  cursor: pointer;
}

.aralik input::-moz-range-track {
  background: transparent;
}

.aralik input::-moz-range-thumb {
  width: 8px;
  height: 8px;
  border: none;
  border-radius: 0;
  background: #000;
  pointer-events: auto;
  cursor: pointer;
}

.degerler {
  display: flex;
  justify-content: space-between;
  margin-top: 8px;
  font-size: 13px;
  color: #777;
}

.temizle {
  margin-top: auto;
  padding: 12px;
  border: 1px solid #000;
  background: #fff;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.3px;
  color: #000;
  cursor: pointer;
}

.temizle:disabled {
  border-color: #ccc;
  color: #bbb;
  cursor: default;
}

.renk-liste {
  padding-bottom: 8px;
}

.renk-satir {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 10px 0;
  border: none;
  background: none;
  font-size: 13px;
  letter-spacing: 0.3px;
  text-align: left;
  color: #777;
  cursor: pointer;
}

.renk-satir:hover,
.renk-satir.secili {
  color: #000;
}

.renk-satir.secili {
  font-weight: 700;
}

.renk-satir.pasif {
  color: #ccc;
  cursor: default;
}

.renk-satir.pasif .ornek {
  opacity: 0.35;
}

.ornek {
  flex: 0 0 12px;
  width: 12px;
  height: 12px;
  border: 1px solid rgba(0, 0, 0, 0.15);
}

.beden-izgara {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px 14px;
  padding: 4px 0 12px;
}

.beden-kutu {
  height: 26px;
  padding: 0;
  border: 1px solid #999;
  background: #fff;
  font-size: 12px;
  color: #777;
  cursor: pointer;
}

.beden-kutu:hover {
  border-color: #000;
  color: #000;
}

.beden-kutu.secili {
  border-color: #000;
  background: #000;
  color: #fff;
}

.beden-kutu.pasif {
  border-color: #e5e5e5;
  color: #ccc;
  cursor: default;
}
</style>