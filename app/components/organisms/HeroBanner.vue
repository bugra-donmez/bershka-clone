<script setup lang="ts">
import type { HeroSlayt } from '~/types/anasayfa'

// otomatik: slaytlar kendiliğinden döner; geri oku yerine duraklat düğmesi çıkar
const props = withDefaults(defineProps<{ slaytlar: HeroSlayt[]; otomatik?: boolean }>(), {
  otomatik: false,
})

const SURE = 5000

const sira = ref(0)
const oynuyor = ref(false)
const slayt = computed(() => props.slaytlar[sira.value] ?? props.slaytlar[0])

function git(yeni: number) {
  const adet = props.slaytlar.length
  sira.value = (yeni + adet) % adet
}

let zamanlayici: ReturnType<typeof setInterval> | undefined

// Elle slayt değişince süre baştan başlar
watch([oynuyor, sira], () => {
  clearInterval(zamanlayici)
  if (oynuyor.value) zamanlayici = setInterval(() => git(sira.value + 1), SURE)
})

// Zamanlayıcı yalnızca tarayıcıda başlar; hareket azaltma tercihinde durur hâlde kalır
onMounted(() => {
  oynuyor.value = props.otomatik && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
})

onBeforeUnmount(() => clearInterval(zamanlayici))
</script>

<template>
  <section v-if="slayt" class="hero" aria-roledescription="slayt gösterisi" aria-label="Öne çıkanlar">
    <div v-if="slayt.hucreler" class="izgara odak-grubu">
      <BaseImage v-for="(h, i) in slayt.hucreler" :key="i" :src="h" alt="" blok />
    </div>
    <BaseImage v-else-if="slayt.gorsel" class="gorsel" :src="slayt.gorsel" alt="" blok />

    <NuxtLink :to="slayt.hedef" class="baslik">
      <span v-if="slayt.etiket" class="etiket">{{ slayt.etiket }}</span>
      <span class="ad">{{ slayt.baslik }}</span>
    </NuxtLink>

    <SlaytGostergesi class="gostergeler" :adet="slaytlar.length" :aktif="sira" @sec="git" />

    <BaseButton
      v-if="otomatik"
      class="dugme duraklat"
      :aria-label="oynuyor ? 'Slayt gösterisini duraklat' : 'Slayt gösterisini başlat'"
      @click="oynuyor = !oynuyor"
    >
      <BaseIcon :ad="oynuyor ? 'duraklat' : 'oynat'" />
    </BaseButton>
    <BaseButton v-else class="dugme geri" aria-label="Önceki slayt" @click="git(sira - 1)">
      <BaseIcon ad="ok-sol" />
    </BaseButton>

    <BaseButton class="dugme ileri" aria-label="Sonraki slayt" @click="git(sira + 1)">
      <BaseIcon ad="ok-sag" />
    </BaseButton>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  height: min(var(--hero-yukseklik), calc(100vh - var(--header-yukseklik)));
  overflow: hidden;
  background: var(--renk-gorsel-zemin);
}

.gorsel {
  width: 100%;
  height: 100%;
}

.izgara {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  grid-template-rows: repeat(2, minmax(0, 1fr));
  height: 100%;
}

.izgara img {
  width: 100%;
  height: 100%;
  min-height: 0;
}

.baslik {
  position: absolute;
  bottom: 75px;
  left: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--bosluk-4);
  width: max-content;
  max-width: calc(100% - 32px);
  color: var(--renk-ana);
  text-align: center;
  text-decoration: none;
  transform: translateX(-50%);
}

.etiket {
  padding: var(--bosluk-2) var(--bosluk-5);
  background: var(--renk-kutu-zemin);
  font-size: var(--yazi-normal);
  font-weight: 700;
}

.ad {
  padding: 0 var(--bosluk-6);
  background: var(--renk-kutu-zemin);
  font-size: var(--yazi-baslik);
  font-weight: 700;
  line-height: 1.35;
}

.gostergeler {
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
}

.dugme {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--hero-ok-boyut);
  height: var(--hero-ok-boyut);
  padding: 0;
  border: none;
  background: var(--renk-dugme-zemin);
  color: var(--renk-ana);
}

.geri,
.ileri {
  top: 50%;
  transform: translateY(-50%);
}

.geri {
  left: 40px;
}

.ileri {
  right: 40px;
}

.duraklat {
  bottom: 40px;
  left: 40px;
}

@media (max-width: 1023px) {
  .hero {
    height: auto;
    aspect-ratio: 1233 / 750;
  }

  /* Dar ekranda 7x2 hücre çok küçülür: 4x2 gösterilir */
  .izgara {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .izgara img:nth-child(n + 9) {
    display: none;
  }

  .baslik {
    bottom: 44px;
  }

  .ad {
    font-size: 28px;
  }

  .gostergeler {
    bottom: 0;
  }

  .geri {
    left: var(--bosluk-s);
  }

  .ileri {
    right: var(--bosluk-s);
  }

  .duraklat {
    bottom: var(--bosluk-s);
    left: var(--bosluk-s);
  }
}
</style>
