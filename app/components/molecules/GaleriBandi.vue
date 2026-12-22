<script setup lang="ts">
// Ürün galerisi bandı: görseller boşluksuz yan yana dizilir ve CSS animasyonuyla sağdan sola kayar.
// Ekranı doldurmak için görseller sırayla tekrar çizilir; gelen dizi değişmez.
const props = defineProps<{ gorseller: string[]; alt: string }>()

const emit = defineEmits<{ tamEkran: [index: number] }>()

// Bir kopyadaki en az kare sayısı: en geniş ekranda bile bandın boş kalmaması için
const EN_AZ_KARE = 12
const KARE_SURESI = 9

// Görsel sayısının tam katı olduğu için döngü A B A B … sırasını bozmaz
const kareler = computed(() => {
  const n = props.gorseller.length
  if (!n) return []
  const adet = Math.ceil(EN_AZ_KARE / n) * n
  return Array.from({ length: adet }, (_, i) => ({ src: props.gorseller[i % n] ?? '', sira: i % n }))
})

const sure = computed(() => `${kareler.value.length * KARE_SURESI}s`)

const durduruldu = ref(false)
const bant = ref<HTMLElement | null>(null)

// Tam ekran, o anda bandın ortasında duran görselden açılır
function tamAc() {
  const kutu = bant.value?.getBoundingClientRect()
  if (!kutu) return
  const orta = kutu.left + kutu.width / 2
  const ortadaki = Array.from(bant.value?.querySelectorAll<HTMLElement>('.kare') ?? []).find((kare) => {
    const r = kare.getBoundingClientRect()
    return r.left <= orta && r.right > orta
  })
  emit('tamEkran', Number(ortadaki?.dataset.sira ?? 0))
}
</script>

<template>
  <div class="galeri-bandi">
    <template v-if="gorseller.length">
      <div ref="bant" class="bant">
        <div class="iz" :class="{ durdu: durduruldu }" :style="{ animationDuration: sure }">
          <!-- İki özdeş kopya: -50% kaydığında başa dönüş görünmez -->
          <template v-for="kopya in 2" :key="kopya">
            <div
              v-for="(k, i) in kareler"
              :key="`${kopya}-${i}`"
              class="kare"
              :class="{ ikinci: kopya === 2 }"
              :data-sira="k.sira"
              :aria-hidden="kopya === 2 || i >= gorseller.length ? 'true' : undefined"
            >
              <BaseImage :src="k.src" :alt="kopya === 1 && i < gorseller.length ? `${alt} ${i + 1}` : ''" blok />
            </div>
          </template>
        </div>
      </div>

      <div class="kontrol">
        <button
          type="button"
          class="oynatma"
          :aria-label="durduruldu ? 'Galeriyi oynat' : 'Galeriyi durdur'"
          :aria-pressed="durduruldu"
          @click="durduruldu = !durduruldu"
        >
          <BaseIcon :ad="durduruldu ? 'oynat' : 'duraklat'" :boyut="14" :kalinlik="2.4" />
        </button>
        <button type="button" aria-label="Tam ekran" @click="tamAc">
          <svg width="14" height="14"viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
            <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
          </svg>
        </button>
      </div>
    </template>

    <div v-else class="gorsel-yok" />
  </div>
</template>

<style scoped>
.galeri-bandi {
  --bant-yukseklik: max(560px, calc(100vh - var(--header-yukseklik)));
  position: relative;
  width: 100%;
  height: var(--bant-yukseklik);
}

.bant {
  height: 100%;
  overflow: hidden;
}

.iz {
  display: flex;
  width: max-content;
  height: 100%;
  animation-name: bant-kay;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}

.iz.durdu {
  animation-play-state: paused;
}

@keyframes bant-kay {
  from {
    transform: translateX(0);
  }

  to {
    transform: translateX(-50%);
  }
}

.kare {
  flex: 0 0 auto;
  width: calc(var(--bant-yukseklik) * 2 / 3);
  height: 100%;
}

.kare img {
  width: 100%;
  height: 100%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
}

.gorsel-yok {
  height: 100%;
  background: var(--renk-gorsel-zemin);
}

/*
  Alt orta. Sayfa, bandın sağını kaplayan bir kart varsa genişliğini `--galeri-kart-alani` ile bildirir.
  Ortadaki düğmeler karta değecekse (bant < 2 × kart alanı + 120px) grup kartın solundaki boşluğun ortasına kayar;
  clamp'teki 9999 çarpanı bu eşikte iki konum arasında geçiş yaptırır.
*/
.kontrol {
  position: absolute;
  left: clamp(
    calc((100% - var(--galeri-kart-alani, 0px)) / 2),
    calc((100% - var(--galeri-kart-alani, 0px) * 2 - 120px) * 9999),
    50%
  );
  bottom: 40px;
  transform: translateX(-50%);
  z-index: 2;
  display: flex;
  gap: var(--bosluk-12);
}

.kontrol button {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: none;
  background: var(--renk-dugme-zemin);
  color: var(--renk-ana);
  cursor: pointer;
}

/* Görünen boyut 32px, dokunma alanı 44px */
.kontrol button::after {
  content: '';
  position: absolute;
  inset: calc(var(--bosluk-6) * -1);
}

@media (min-width: 768px) and (max-width: 1023px) {
  /* Tablette yan yana iki görsel */
  .galeri-bandi {
    --bant-yukseklik: 75vw;
  }
}

@media (max-width: 767px) {
  .galeri-bandi {
    --bant-yukseklik: 150vw;
  }
}

/* Hareket azaltma: bant durur, elle kaydırılır; tekrar kopyası ve oynatma düğmesi gizlenir */
@media (prefers-reduced-motion: reduce) {
  .bant {
    overflow-x: auto;
  }

  .iz {
    animation: none;
  }

  .kare.ikinci,
  .oynatma {
    display: none;
  }
}
</style>
