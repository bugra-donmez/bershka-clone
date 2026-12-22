<script setup lang="ts">
// Tam ekran ürün görseli: büyük görsel ekranı kaplar, sol altta küçük görsel sütunu durur.
// Esc kapatır, ← → görseli değiştirir; odak yönetimi `useDialogOdak` ile.
const props = defineProps<{
  acik: boolean
  gorseller: string[]
  alt: string
  // Açılışta gösterilecek görselin `gorseller` içindeki sırası
  baslangic: number
}>()

const emit = defineEmits<{ kapat: [] }>()

const liste = computed(() => [...new Set(props.gorseller)])
const secili = ref(0)

watch(
  () => props.acik,
  (a) => {
    if (a) secili.value = Math.max(0, liste.value.indexOf(props.gorseller[props.baslangic] ?? ''))
  }
)

const kutu = ref<HTMLElement | null>(null)
const { tusBasildi } = useDialogOdak(kutu, () => props.acik)
useEscKapat(() => emit('kapat'), () => props.acik)

function git(yon: number) {
  const n = liste.value.length
  if (n) secili.value = (secili.value + yon + n) % n
}

// Pencere düzeyinde dinlenir: görsele tıklayınca odak body'ye düşse de tuşlar çalışır
function tus(e: KeyboardEvent) {
  if (!props.acik) return
  if (e.key === 'ArrowLeft') git(-1)
  else if (e.key === 'ArrowRight') git(1)
  else tusBasildi(e)
}

onMounted(() => window.addEventListener('keydown', tus))
onUnmounted(() => window.removeEventListener('keydown', tus))
</script>

<template>
  <div v-if="acik" ref="kutu" class="tam" role="dialog" aria-modal="true" aria-label="Ürün görselleri">
    <button type="button" class="kapat" aria-label="Kapat" @click="emit('kapat')">
      <BaseIcon ad="kapat" :boyut="18" :kalinlik="2.2" />
    </button>

    <BaseImage class="buyuk" :src="liste[secili] ?? ''" :alt="`${alt} ${secili + 1}`" blok />

    <ul v-if="liste.length > 1" class="kucukler">
      <li v-for="(g, i) in liste" :key="g">
        <button
          type="button"
          class="kucuk"
          :class="{ aktif: i === secili }"
          :aria-label="`${i + 1}. görsel`"
          :aria-current="i === secili ? 'true' : undefined"
          @click="secili = i"
        >
          <BaseImage :src="g" alt="" blok />
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.tam {
  position: fixed;
  inset: 0;
  z-index: var(--z-tam-ekran);
  height: 100dvh;
  background: var(--renk-ana);
}

.buyuk {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.kapat {
  position: absolute;
  top: 35px;
  right: 17px;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: none;
  background: var(--renk-dugme-zemin);
  color: var(--renk-ana);
  cursor: pointer;
}

/* Görünen boyuttan büyük dokunma alanı (en az 44px) */
.kapat::after,
.kucuk::after {
  content: '';
  position: absolute;
  inset: calc(var(--bosluk-4) * -1);
}

.kucukler {
  position: absolute;
  left: 17px;
  bottom: 22px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.kucuk {
  position: relative;
  display: block;
  width: 46px;
  height: 58px;
  padding: 0;
  border: 1px solid transparent;
  background: none;
  cursor: pointer;
}

.kucuk img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.6;
}

.kucuk.aktif {
  border-color: var(--renk-zemin);
}

.kucuk.aktif img {
  opacity: 1;
}

@media (max-width: 767px) {
  .kucuk {
    width: 36px;
    height: 46px;
  }
}
</style>
