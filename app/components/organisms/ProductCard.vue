<script setup lang="ts">
import type { Urun } from '~/types/urun'

const props = defineProps<{ urun: Urun }>()

// Hızlı önizleme isteği: kart yalnızca olayı yollar, pencereyi liste/şablon açar
const emit = defineEmits<{ onizle: [urunId: number] }>()

const favori = useFavoriStore()
const panelliEkle = useSepeteEkle()

const bedenAcik = ref(false)
const tukendi = computed(() => tukendiMi(props.urun))

const hedef = computed(() => `/urun/${props.urun.id}`)
const buyukAd = computed(() => props.urun.ad.toLocaleUpperCase('tr'))
// Misafir favorileri tarayıcı deposundan gelir; mount olana kadar "favori değil" çizilir
const istemciHazir = useIstemciHazir()
const favorili = computed(() => istemciHazir.value && favori.favoriMi(props.urun.id))

function bedenSec(beden: string) {
  panelliEkle(props.urun, beden)
  bedenAcik.value = false
}
</script>

<template>
  <div class="card" :class="{ 'beden-acik': bedenAcik && !tukendi }" @mouseleave="bedenAcik = false">
    <div class="gorsel">
      <NuxtLink :to="hedef" class="gorsel-link">
        <BaseImage :src="urun.gorsel" :alt="urun.ad" blok zemin />
      </NuxtLink>

      <BaseBadge v-if="urun.yeni" variant="kart" class="yeni">NEW</BaseBadge>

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
          aria-label="Hızlı önizleme"
          title="HIZLI ÖNİZLEME"
          @click="emit('onizle', urun.id)"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </button>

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

        <FavoriteButton class="ikon" :aktif="favorili" @click="favori.degistir(urun.id)" />
      </div>
    </div>

    <NuxtLink :to="hedef" class="bilgi">
      <p v-if="urun.etiket" class="etiket" :class="{ kampanya: urun.etiket.startsWith('KAMPANYA') }">{{ urun.etiket }}</p>
      <p class="ad">{{ buyukAd }}</p>

      <ProductPrice class="fiyat-satir" :fiyat="urun.fiyat" :eski-fiyat="urun.eskiFiyat" :tukendi="tukendi">
        <BaseBadge v-if="tukendi" variant="tukendi">TÜKENDİ</BaseBadge>
      </ProductPrice>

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
}

.yeni {
  position: absolute;
  top: 0;
  left: 0;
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

.ikon.tukendi {
  color: #aaa;
  cursor: default;
}

.renk {
  font-size: 13px;
  color: #777;
}

.etiket.kampanya {
  color: #d62828;
}

/* Dokunmatik ve küçük ekran: 44px hedefler; fareyle kullanılan masaüstü değişmez */
@media (max-width: 1023px), (hover: none) {
  .ikonlar {
    right: 6px;
    bottom: 6px;
    gap: var(--bosluk-s);
  }

  .ikon {
    width: 44px;
    height: 44px;
  }

  /* Beden listesi açıkken yalnızca sepet düğmesi (kapatmak için) kalır, liste onun üstüne açılır */
  .beden-acik .ikon:not(:nth-child(2)) {
    display: none;
  }

  .bedenler {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(44px, 1fr));
    bottom: 56px;
    max-height: calc(100% - 56px);
    padding: var(--bosluk-4) 0;
    overflow-y: auto;
  }

  .bedenler button {
    min-height: 44px;
    padding: 0;
    text-align: center;
  }
}

@media (max-width: 767px) {
  .bilgi {
    padding: var(--bosluk-s) var(--bosluk-s) var(--bosluk-14);
    overflow-wrap: anywhere;
  }

  .fiyat-satir {
    flex-wrap: wrap;
    gap: var(--bosluk-4) var(--bosluk-s);
  }
}

</style>