<script setup lang="ts">
import type { BaseSelectVariant } from '~/types/atoms'

const model = defineModel<string>({ default: '' })

withDefaults(
  defineProps<{
    variant?: BaseSelectVariant
    ariaLabel?: string
    hata?: boolean
  }>(),
  { variant: 'form', ariaLabel: undefined, hata: false },
)
</script>

<template>
  <div class="base-select" :class="[`base-select--${variant}`, { 'base-select--hata': hata }]">
    <select v-model="model" class="base-select__alan" :aria-label="ariaLabel">
      <slot />
    </select>
    <svg
      v-if="variant !== 'arac'"
      class="base-select__ok"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path d="M5 9l7 7 7-7" />
    </svg>
  </div>
</template>

<style scoped>
.base-select {
  position: relative;
}

.base-select__ok {
  position: absolute;
  right: var(--bosluk-12);
  pointer-events: none;
}

/* FormSecim: ödeme ve hesap formları */
.base-select--form .base-select__alan {
  width: 100%;
  height: var(--girdi-yukseklik);
  padding: 0 var(--bosluk-34) 0 var(--bosluk-14);
  border: 1px solid var(--renk-kenar-orta);
  background: var(--renk-zemin);
  font-size: var(--yazi-kucuk);
  letter-spacing: var(--harf-araligi-ince);
  color: var(--renk-ana);
  appearance: none;
  cursor: pointer;
}

.base-select--form .base-select__alan:focus {
  outline: none;
  border-color: var(--renk-ana);
}

.base-select--form .base-select__alan:invalid,
.base-select--form .base-select__alan:has(option[value='']:checked) {
  color: var(--renk-yazi-soluk);
}

.base-select--form .base-select__ok {
  top: calc((var(--girdi-yukseklik) - 14px) / 2);
  width: 14px;
  height: 14px;
  stroke-width: 2.6;
}

/* Hata durumu (focus'tan güçlü) */
.base-select--form.base-select--hata .base-select__alan {
  border-color: var(--renk-hata);
}

/* Ürünler sayfasındaki sıralama aracı: yerel görünüm */
.base-select--arac {
  display: contents;
}

.base-select--arac .base-select__alan {
  padding: var(--bosluk-10) var(--bosluk-12);
  border: 1px solid var(--renk-kenar-koyu);
  background: var(--renk-zemin);
  font-size: var(--yazi-normal);
}

/* Giriş ve kayıt panelindeki ülke kodu */
.base-select--telefon {
  flex: 0 0 110px;
}

.base-select--telefon .base-select__alan {
  width: 100%;
  height: var(--girdi-yukseklik-buyuk);
  padding: 0 var(--bosluk-xl) 0 var(--bosluk-m);
  border: 1px solid var(--renk-kenar-koyu);
  background: var(--renk-zemin);
  font-size: var(--yazi-orta);
  appearance: none;
  cursor: pointer;
}

.base-select--telefon .base-select__alan:focus {
  outline: none;
  border-color: var(--renk-ana);
}

.base-select--telefon .base-select__ok {
  top: var(--bosluk-m);
  width: 16px;
  height: 16px;
  stroke-width: 2.4;
}
</style>
