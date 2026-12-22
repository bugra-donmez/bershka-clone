<script setup lang="ts">
import type { Filtre } from '~/types/filtre'

// Küçük ekran (1023px ve altı) filtre paneli: sağdan açılır. Filtre alanları `FilterSidebar`dır;
// filtre durumu sayfayı kuran organizmada kalır, burada yalnızca açık/kapalı durumu yönetilir.
defineProps<{
  filtre: Filtre
  tumRenkler: string[]
  tumBedenler: string[]
  sinirMin: number
  sinirMax: number
  musaitRenkler: Set<string>
  musaitBedenler: Set<string>
  sonucSayisi: number
  temizlenebilir: boolean
}>()

const emit = defineEmits<{ temizle: [] }>()

const arayuz = useArayuzStore()
const route = useRoute()

const kutu = ref<HTMLElement | null>(null)
const baslikId = useId()
const acik = computed(() => arayuz.filtrePaneliAcik)

function kapat() {
  arayuz.filtrePaneliKapat()
}

// Sayfa değişince kapanır
watch(() => route.fullPath, kapat)

// Masaüstü genişliğine geçilince kapanır (kaydırma kilidi kalmasın)
let masaustuSorgusu: MediaQueryList | null = null

function masaustuDegisti(e: MediaQueryListEvent) {
  if (e.matches) kapat()
}

const { tusBasildi } = useDialogOdak(kutu, () => acik.value)
useEscKapat(kapat, () => acik.value)

onMounted(() => {
  masaustuSorgusu = window.matchMedia('(min-width: 1024px)')
  masaustuSorgusu.addEventListener('change', masaustuDegisti)
})

// useDialogOdak'tan sonra kaydedilir: önce kaydırma kilidi kalkar, sonra durum kapanır
onUnmounted(() => {
  masaustuSorgusu?.removeEventListener('change', masaustuDegisti)
  kapat()
})
</script>

<template>
  <Transition name="filtre-panel">
    <BaseOverlay v-if="acik" @click.self="kapat">
      <div
        id="mobil-filtre-paneli"
        ref="kutu"
        class="cekmece"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="baslikId"
        @keydown="tusBasildi"
      >
        <div class="ust">
          <h2 :id="baslikId">FİLTRELE</h2>
          <BaseButton variant="ikon" class="kapat" aria-label="Filtre panelini kapat" @click="kapat">
            <BaseIcon ad="kapat" :kalinlik="2.2" />
          </BaseButton>
        </div>

        <div class="govde">
          <FilterSidebar
            gomulu
            :filtre="filtre"
            :tum-renkler="tumRenkler"
            :tum-bedenler="tumBedenler"
            :sinir-min="sinirMin"
            :sinir-max="sinirMax"
            :musait-renkler="musaitRenkler"
            :musait-bedenler="musaitBedenler"
          />
        </div>

        <div class="alt-cubuk">
          <BaseButton variant="cerceveli" class="temizle" :disabled="!temizlenebilir" @click="emit('temizle')">
            TEMİZLE
          </BaseButton>
          <BaseButton variant="devam" class="goster" @click="kapat">SONUÇLARI GÖSTER ({{ sonucSayisi }})</BaseButton>
        </div>
      </div>
    </BaseOverlay>
  </Transition>
</template>

<style scoped>
.cekmece {
  display: flex;
  flex-direction: column;
  width: min(100%, 420px);
  height: 100%;
  background: var(--renk-zemin);
}

.ust {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: var(--header-yukseklik);
  padding: 0 var(--bosluk-s) 0 var(--bosluk-m);
  border-bottom: 1px solid var(--renk-kenar);
}

h2 {
  margin: 0;
  font-size: var(--yazi-kucuk);
  font-weight: 700;
  letter-spacing: var(--harf-araligi-ince);
}

.kapat {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
}

.govde {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.alt-cubuk {
  display: flex;
  gap: var(--bosluk-s);
  padding: var(--bosluk-12) var(--bosluk-m);
  border-top: 1px solid var(--renk-kenar);
}

.alt-cubuk .temizle {
  height: var(--dugme-yukseklik);
  padding: 0 var(--bosluk-m);
}

.alt-cubuk .temizle:disabled {
  border-color: var(--renk-kenar-koyu);
  background: var(--renk-zemin);
  color: var(--renk-pasif);
  cursor: default;
}

.alt-cubuk .goster {
  flex: 1;
  min-width: 0;
  padding: 0 var(--bosluk-s);
}

.filtre-panel-enter-active,
.filtre-panel-leave-active {
  transition: opacity var(--sure-gecis);
}

.filtre-panel-enter-active .cekmece,
.filtre-panel-leave-active .cekmece {
  transition: transform var(--sure-gecis);
}

.filtre-panel-enter-from,
.filtre-panel-leave-to {
  opacity: 0;
}

.filtre-panel-enter-from .cekmece,
.filtre-panel-leave-to .cekmece {
  transform: translateX(40px);
}

/* Masaüstünde hiç görünmez */
@media (min-width: 1024px) {
  .base-overlay.base-overlay--sag {
    display: none;
  }
}
</style>
