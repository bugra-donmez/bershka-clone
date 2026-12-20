<script setup lang="ts">
import type { BaseButtonVariant } from '~/types/atoms'

withDefaults(
  defineProps<{
    variant?: BaseButtonVariant
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
    aktif?: boolean
  }>(),
  { variant: 'stilsiz', type: 'button', disabled: false, aktif: false },
)
</script>

<template>
  <button
    class="base-button"
    :class="[`base-button--${variant}`, { 'base-button--aktif': aktif }]"
    :type="type"
    :disabled="disabled"
  >
    <slot />
  </button>
</template>

<style scoped>
.base-button {
  cursor: pointer;
}

/* Siyah dolu, ödeme adımlarındaki DEVAM ET */
.base-button--devam {
  min-width: var(--dugme-min-genislik);
  height: var(--dugme-yukseklik);
  padding: 0 var(--bosluk-18);
  border: none;
  background: var(--renk-ana);
  color: var(--renk-zemin);
  font-size: var(--yazi-kucuk);
  font-weight: 700;
  letter-spacing: var(--harf-araligi-ince);
}

.base-button--devam:disabled {
  background: var(--renk-pasif);
  cursor: default;
}

/* Metin düğmesi, ödeme adımlarındaki geri bağlantısı */
.base-button--metin {
  display: inline-flex;
  align-items: center;
  gap: var(--bosluk-10);
  padding: 0;
  border: none;
  background: none;
  font-size: var(--yazi-kucuk);
  font-weight: 700;
  letter-spacing: var(--harf-araligi-ince);
  color: var(--renk-ana);
}

/* Giriş ve kayıt sayfalarındaki siyah dolu düğme */
.base-button--sayfa {
  padding: var(--bosluk-14);
  border: none;
  background: var(--renk-ana);
  color: var(--renk-zemin);
  font-size: var(--yazi-normal);
  letter-spacing: var(--harf-araligi);
}

.base-button--sayfa:disabled {
  background: var(--renk-pasif-koyu);
  cursor: not-allowed;
}

/* Çerçeveli, üzerine gelince tersleşen düğme (bülten) */
.base-button--cerceveli {
  padding: var(--bosluk-12) var(--bosluk-l);
  border: 1px solid var(--renk-ana);
  background: var(--renk-zemin);
  font-size: var(--yazi-orta);
  font-weight: 700;
}

.base-button--cerceveli:hover {
  background: var(--renk-ana);
  color: var(--renk-zemin);
}

/* İkon düğmesi: yalnızca ikon taşıyan, çerçevesiz ve zeminsiz düğme */
.base-button--ikon {
  padding: 0;
  border: none;
  background: none;
  color: var(--renk-ana);
}

/* Seçilebilir etiket düğmesi (kategori çipi) */
.base-button--etiket {
  padding: var(--bosluk-s) var(--bosluk-14);
  border: 1px solid var(--renk-kenar-koyu);
  background: var(--renk-zemin);
  font-size: var(--yazi-kucuk);
  letter-spacing: var(--harf-araligi);
}

.base-button--etiket:hover {
  border-color: var(--renk-ana);
}

.base-button--etiket.base-button--aktif {
  background: var(--renk-ana);
  color: var(--renk-zemin);
  border-color: var(--renk-ana);
}
</style>
