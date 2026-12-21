<script setup lang="ts">
import type { KayitliAdres } from '~/types/adres'

// Adres ekle/düzenle penceresi (modal). Erişilebilirlik: role="dialog", aria-modal,
// aria-labelledby, Esc ile kapanma, açılınca ilk alana odak, Tab ile odak pencerede
// döner, kapanınca odak tetikleyiciye döner, açıkken arka plan kaydırılamaz.
const props = defineProps<{
  acik: boolean
  adres: KayitliAdres
  duzenleme?: boolean
  kaydediliyor?: boolean
  hata?: string
}>()

const emit = defineEmits<{ kapat: []; kaydet: [KayitliAdres] }>()

const kutu = ref<HTMLElement | null>(null)
const baslikId = useId()
let tetikleyici: HTMLElement | null = null
let oncekiKaydirma = ''

const ODAKLANABILIR = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

function kapat() {
  // Kayıt sürerken pencere kapanmaz
  if (!props.kaydediliyor) emit('kapat')
}

function kaydirmayiKilitle(kilit: boolean) {
  if (kilit) {
    oncekiKaydirma = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = oncekiKaydirma
  }
}

watch(
  () => props.acik,
  async (a) => {
    if (a) {
      tetikleyici = document.activeElement instanceof HTMLElement ? document.activeElement : null
      kaydirmayiKilitle(true)
      await nextTick()
      kutu.value?.querySelector<HTMLElement>('input, select')?.focus()
    } else {
      kaydirmayiKilitle(false)
      tetikleyici?.focus()
      tetikleyici = null
    }
  }
)

// Tab odağı pencerenin dışına kaçırmaz
function tusBasildi(e: KeyboardEvent) {
  if (e.key !== 'Tab' || !kutu.value) return
  const ogeler = Array.from(kutu.value.querySelectorAll<HTMLElement>(ODAKLANABILIR))
  const ilk = ogeler[0]
  const son = ogeler[ogeler.length - 1]
  if (!ilk || !son) return

  const aktif = document.activeElement
  if (e.shiftKey && (aktif === ilk || !kutu.value.contains(aktif))) {
    e.preventDefault()
    son.focus()
  } else if (!e.shiftKey && (aktif === son || !kutu.value.contains(aktif))) {
    e.preventDefault()
    ilk.focus()
  }
}

useEscKapat(kapat, () => props.acik)

onUnmounted(() => {
  if (props.acik) kaydirmayiKilitle(false)
})
</script>

<template>
  <Transition name="modal">
    <BaseOverlay v-if="acik" konum="orta" koyuluk="15" @click.self="kapat">
      <div
        ref="kutu"
        class="kutu"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="baslikId"
        @keydown="tusBasildi"
      >
        <BaseButton variant="ikon" class="kapat" aria-label="Kapat" @click="kapat">
          <BaseIcon ad="kapat" :boyut="18" :kalinlik="2.2" />
        </BaseButton>

        <h2 :id="baslikId">{{ duzenleme ? 'ADRESİ DÜZENLE' : 'YENİ ADRES EKLE' }}</h2>

        <AdresFormu
          :baslangic="adres"
          :kaydediliyor="kaydediliyor"
          :hata="hata"
          @kaydet="emit('kaydet', $event)"
          @vazgec="kapat"
        />
      </div>
    </BaseOverlay>
  </Transition>
</template>

<style scoped>
.kutu {
  position: relative;
  width: min(544px, calc(100% - 32px));
  max-height: calc(100vh - 32px);
  padding: 48px 48px 40px;
  overflow-y: auto;
  background: #fff;
}

.kapat {
  position: absolute;
  top: 18px;
  right: 22px;
}

h2 {
  margin: 0 0 var(--bosluk-l);
  font-size: var(--yazi-buyuk);
  font-weight: 700;
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

@media (max-width: 480px) {
  .kutu {
    padding: 48px var(--bosluk-m) var(--bosluk-l);
  }
}
</style>
