<script setup lang="ts">
import type { BaseTextareaVariant } from '~/types/atoms'

const model = defineModel<string>({ default: '' })

withDefaults(
  defineProps<{
    variant?: BaseTextareaVariant
    placeholder?: string
    satir?: number
    hata?: boolean
  }>(),
  { variant: 'alan', placeholder: undefined, satir: 5, hata: false },
)
</script>

<template>
  <textarea
    v-model="model"
    class="base-textarea"
    :class="[`base-textarea--${variant}`, { 'base-textarea--hata': hata }]"
    :placeholder="placeholder"
    :rows="satir"
  />
</template>

<style scoped>
.base-textarea {
  display: block;
  width: 100%;
  resize: vertical;
}

/* Giriş ve kayıt sayfaları (BaseInput 'sayfa' ile aynı) */
.base-textarea--sayfa {
  padding: var(--bosluk-12);
  border: 1px solid var(--renk-kenar-koyu);
  font-size: var(--yazi-normal);
}

.base-textarea--sayfa:focus {
  outline: none;
  border-color: var(--renk-ana);
}

/* FormMetin: iletişim ve hesap formları (BaseInput 'alan' ile aynı) */
.base-textarea--alan {
  min-height: var(--girdi-yukseklik-mesaj);
  padding: var(--bosluk-12) var(--bosluk-14);
  border: 1px solid var(--renk-kenar-orta);
  background: var(--renk-zemin);
  font-size: var(--yazi-kucuk);
  letter-spacing: var(--harf-araligi-ince);
  color: var(--renk-ana);
}

.base-textarea--alan:focus {
  outline: none;
  border-color: var(--renk-ana);
}

.base-textarea--alan::placeholder {
  color: var(--renk-yazi-soluk);
}

/* Hata durumu (focus'tan güçlü) */
.base-textarea--alan.base-textarea--hata {
  border-color: var(--renk-hata);
}
</style>
