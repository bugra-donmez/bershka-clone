<script setup lang="ts">
import type { BaseCheckboxVariant } from '~/types/atoms'

const model = defineModel<boolean>({ default: false })

withDefaults(defineProps<{ variant?: BaseCheckboxVariant }>(), { variant: 'onay' })
</script>

<template>
  <label class="base-checkbox" :class="`base-checkbox--${variant}`">
    <input v-model="model" class="base-checkbox__kutu" type="checkbox" />
    <span class="base-checkbox__etiket"><slot /></span>
  </label>
</template>

<style scoped>
.base-checkbox {
  display: flex;
  gap: var(--bosluk-10);
  cursor: pointer;
}

.base-checkbox__kutu {
  flex: 0 0 auto;
  accent-color: var(--renk-ana);
}

.base-checkbox--onay,
.base-checkbox--hesap {
  align-items: flex-start;
  line-height: 1.5;
}

.base-checkbox--onay .base-checkbox__kutu,
.base-checkbox--hesap .base-checkbox__kutu {
  margin: var(--bosluk-1) 0 0;
}

/* Ödeme özetindeki onaylar */
.base-checkbox--onay {
  font-size: var(--yazi-10);
}

.base-checkbox--onay .base-checkbox__kutu {
  width: var(--kutu-14);
  height: var(--kutu-14);
}

.base-checkbox--onay :slotted(a),
.base-checkbox--sart :slotted(a) {
  color: var(--renk-ana);
}

/* Hediye kartı şartları */
.base-checkbox--sart {
  align-items: center;
  font-size: var(--yazi-11);
}

.base-checkbox--sart .base-checkbox__kutu {
  width: var(--kutu-16);
  height: var(--kutu-16);
}

/* Giriş ve kayıt paneli */
.base-checkbox--hesap {
  font-size: var(--yazi-orta);
}

.base-checkbox--hesap .base-checkbox__kutu {
  width: var(--kutu-18);
  height: var(--kutu-18);
}

.base-checkbox--hesap :slotted(a) {
  color: var(--renk-ana);
}

/* Filtre kenar çubuğu: kutu sağda, özel görünüm */
.base-checkbox--filtre {
  align-items: center;
  justify-content: space-between;
  padding: var(--bosluk-10) 0;
  font-size: var(--yazi-orta);
  letter-spacing: var(--harf-araligi-ince);
}

.base-checkbox--filtre .base-checkbox__kutu {
  order: 2;
  appearance: none;
  -webkit-appearance: none;
  width: var(--kutu-20);
  height: var(--kutu-20);
  margin: 0;
  border: 1px solid var(--renk-ana);
  background: var(--renk-zemin);
}

.base-checkbox--filtre .base-checkbox__kutu:checked {
  background: var(--renk-ana);
  box-shadow: inset 0 0 0 3px var(--renk-zemin);
}

/* Küçük ekranda etiket satırı 44px dokunma hedefi olur (filtre varyantı kendi panelinde) */
@media (max-width: 1023px) {
  .base-checkbox--onay,
  .base-checkbox--sart,
  .base-checkbox--hesap {
    min-height: 44px;
  }
}
</style>
