<script setup lang="ts">
import type { Urun } from '~/types/urun'

const props = defineProps<{ urun: Urun }>()

const favori = useFavoriStore()
const panelliEkle = useSepeteEkle()

const bedenAcik = ref(false)
const tukendi = computed(() => tukendiMi(props.urun))

const hedef = computed(() => `/urun/${props.urun.id}`)
const buyukAd = computed(() => props.urun.ad.toLocaleUpperCase('tr'))
const favorili = computed(() => favori.favoriMi(props.urun.id))

function bedenSec(beden: string) {
  panelliEkle(props.urun, beden)
  bedenAcik.value = false
}
</script>

<template>
  <div class="card" @mouseleave="bedenAcik = false">
    <div class="gorsel">
      <NuxtLink :to="hedef" class="gorsel-link">
        <img :src="urun.gorsel" :alt="urun.ad" />
      </NuxtLink>

      <span v-if="urun.yeni" class="yeni">NEW</span>

      <Transition name="beden">
        <ul v-if="bedenAcik && !tukendi" class="bedenler">
          <li v-for="b in urun.bedenler" :key="b">
            <button type="button" @click="bedenSec(b)">{{ b }}</button>
          </li>
        </ul>
      </Transition>

      <div class="ikonlar">
        <button
          type="button"
          class="ikon"
          :class="{ tukendi }"
          :aria-label="tukendi ? 'Tükendi' : 'Sepete ekle'"
          @click="!tukendi && (bedenAcik = !bedenAcik)"
        >
          <svg v-if="tukendi" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" />
            <path d="M3 6l9 7 9-7" />
          </svg>
          <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M5 8h14l-1 13H6L5 8z" />
            <path d="M9 8V6a3 3 0 016 0v2" />
          </svg>
        </button>

        <button
          type="button"
          class="ikon"
          :aria-label="favorili ? 'Favorilerden çıkar' : 'Favorilere ekle'"
          @click="favori.degistir(urun.id)"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            :fill="favorili ? 'currentColor' : 'none'"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <path d="M6 3h12v18l-6-4-6 4z" />
          </svg>
        </button>
      </div>
    </div>

    <NuxtLink :to="hedef" class="bilgi">
      <p v-if="urun.etiket" class="etiket" :class="{ kampanya: urun.etiket.startsWith('KAMPANYA') }">{{ urun.etiket }}</p>
      <p class="ad">{{ buyukAd }}</p>

      <p class="fiyat-satir">
        <span class="fiyat" :class="{ indirim: urun.eskiFiyat, tukendi: tukendi && !urun.eskiFiyat }">{{ fiyatYaz(urun.fiyat) }}</span>
        <span v-if="urun.eskiFiyat" class="eski">{{ fiyatYaz(urun.eskiFiyat) }}</span>
        <span v-if="tukendi" class="tukendi-yazi">TÜKENDİ</span>
      </p>

      <p class="renk">{{ urun.renkSayisi }} RENK</p>
    </NuxtLink>
  </div>
</template>

<style scoped>
.card {
  min-width: 0;
  color: inherit;
}

.gorsel {
  position: relative;
  overflow: hidden;
}

.gorsel-link {
  display: block;
}

img {
  width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  display: block;
  background: var(--renk-gorsel-zemin);
}

.yeni {
  position: absolute;
  top: 0;
  left: 0;
  padding: 4px 6px;
  background: #fff;
  color: #000;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.3px;
}

.bedenler {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1;
  margin: 0;
  padding: 6px 0;
  list-style: none;
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(14px);
}

.bedenler button {
  display: block;
  width: 100%;
  padding: 10px 12px;
  border: none;
  background: none;
  font-size: 13px;
  font-weight: 700;
  text-align: left;
  color: #000;
  cursor: pointer;
}

.bedenler button:hover {
  background: rgba(255, 255, 255, 0.9);
}

.beden-enter-active,
.beden-leave-active {
  transition: opacity 0.15s, transform 0.15s;
}

.beden-enter-from,
.beden-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

.ikonlar {
  position: absolute;
  right: 10px;
  bottom: 10px;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ikon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: none;
  background: rgba(255, 255, 255, 0.92);
  color: #000;
  cursor: pointer;
}

.ikon:hover {
  background: #fff;
}

.bilgi {
  display: block;
  padding: 10px 10px 18px;
  color: inherit;
  text-decoration: none;
}

.bilgi p {
  margin: 0;
}

.etiket {
  margin-bottom: 2px !important;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.3px;
}

.ad {
  margin-bottom: 6px !important;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.3;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fiyat-satir {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px !important;
}

.fiyat {
  font-size: 13px;
  font-weight: 700;
}

.fiyat.indirim {
  padding: 1px 3px;
  background: #d62828;
  color: #fff;
}

.fiyat.tukendi {
  color: var(--renk-hata);
  text-decoration: line-through;
}

.tukendi-yazi {
  font-size: var(--yazi-kucuk);
  font-weight: 700;
  color: var(--renk-hata);
}

.ikon.tukendi {
  color: #aaa;
  cursor: default;
}

.eski {
  font-size: 12px;
  color: #888;
  text-decoration: line-through;
}

.renk {
  font-size: 13px;
  color: #777;
}

.etiket.kampanya {
  color: #d62828;
}

</style>