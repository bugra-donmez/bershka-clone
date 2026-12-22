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

function kapat() {
  // Kayıt sürerken pencere kapanmaz
  if (!props.kaydediliyor) emit('kapat')
}

// Odak tuzağı, kaydırma kilidi ve odağı geri verme ortak composable'da; ilk odak ilk alan
const { tusBasildi } = useDialogOdak(kutu, () => props.acik, 'input, select')

useEscKapat(kapat, () => props.acik)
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

@media (max-width: 1023px) {
  .kapat {
    top: var(--bosluk-s);
    right: var(--bosluk-s);
    width: 44px;
    height: 44px;
  }
}

@media (max-width: 767px) {
  .kutu {
    padding: 56px var(--bosluk-m) var(--bosluk-l);
  }
}
</style>
