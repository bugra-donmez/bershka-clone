<script setup lang="ts">
import type { BaseInputVariant } from '~/types/atoms'

const model = defineModel<string>({ default: '' })

withDefaults(
  defineProps<{
    variant?: BaseInputVariant
    type?: string
    placeholder?: string
    hata?: boolean
  }>(),
  { variant: 'sayfa', type: 'text', placeholder: undefined, hata: false },
)
</script>

<template>
  <input
    v-model="model"
    class="base-input"
    :class="[`base-input--${variant}`, { 'base-input--hata': hata }]"
    :type="type"
    :placeholder="placeholder"
  />
</template>

<style scoped>
/* Giriş ve kayıt sayfaları */
.base-input--sayfa {
  padding: var(--bosluk-12);
  border: 1px solid var(--renk-kenar-koyu);
  font-size: var(--yazi-normal);
}

.base-input--sayfa:focus {
  outline: none;
  border-color: var(--renk-ana);
}

/* Ürünler sayfasındaki arama aracı */
.base-input--arac {
  flex: 1;
  padding: var(--bosluk-10) var(--bosluk-12);
  border: 1px solid var(--renk-kenar-koyu);
  font-size: var(--yazi-normal);
}

/* Ana sayfa bülteni */
.base-input--bulten {
  width: var(--girdi-genislik-bulten);
  padding: var(--bosluk-12);
  border: 1px solid var(--renk-ana);
  font-size: var(--yazi-normal);
}

/* Kategori ve cinsiyet ana sayfalarındaki bülten kutusu */
.base-input--bulten-kutu {
  width: var(--girdi-genislik-bulten-kutu);
  height: var(--girdi-yukseklik-50);
  padding: 0 var(--bosluk-14);
  border: 1px solid var(--renk-ana);
  font-size: var(--yazi-normal);
}

/* Mağaza bulucudaki adres araması */
.base-input--magaza {
  flex: 1;
  height: var(--girdi-yukseklik);
  padding: 0 var(--bosluk-12);
  border: 1px solid var(--renk-kenar-orta);
  font-size: var(--yazi-11);
  letter-spacing: var(--harf-araligi-ince);
}

.base-input--magaza:focus {
  outline: none;
  border-color: var(--renk-ana);
}

/* Sepetteki indirim kodu alanı */
.base-input--kod {
  flex: 1;
  height: var(--girdi-yukseklik-42);
  padding: 0 var(--bosluk-12);
  border: 1px solid var(--renk-kenar-orta);
  font-size: var(--yazi-kucuk);
  letter-spacing: var(--harf-araligi-ince);
}

.base-input--kod:focus {
  outline: none;
  border-color: var(--renk-ana);
}

/* FormAlan: ödeme ve hesap formları */
.base-input--alan {
  width: 100%;
  height: var(--girdi-yukseklik);
  padding: 0 var(--bosluk-14);
  border: 1px solid var(--renk-kenar-orta);
  background: var(--renk-zemin);
  font-size: var(--yazi-kucuk);
  letter-spacing: var(--harf-araligi-ince);
  color: var(--renk-ana);
}

.base-input--alan:focus {
  outline: none;
  border-color: var(--renk-ana);
}

.base-input--alan::placeholder {
  color: var(--renk-yazi-soluk);
}

/* Hata durumu (focus'tan güçlü) */
.base-input--alan.base-input--hata {
  border-color: var(--renk-hata);
}
</style>
