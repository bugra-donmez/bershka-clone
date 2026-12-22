<script setup lang="ts">
import type { KayitliAdres } from '~/types/adres'

// Kayıtlı bir adresin özeti. Yalnızca props ve emit; silme onayı üst bileşende.
defineProps<{ adres: KayitliAdres; silmeOnayi?: boolean; pasif?: boolean }>()
const emit = defineEmits<{ duzenle: []; sil: []; silOnayla: []; silVazgec: [] }>()
</script>

<template>
  <article class="adres-karti">
    <p class="ilk">{{ `${adres.sokak} ${adres.katDaire}`.trim().toLocaleUpperCase('tr') }}</p>
    <p>{{ adres.postaKodu }} {{ adres.mahalle }} / {{ adres.sehir }}</p>
    <p>{{ adres.ad }} {{ adres.soyad }}</p>
    <p>{{ adres.telKod }} {{ adres.telefon }}</p>

    <div class="islemler">
      <template v-if="silmeOnayi">
        <span class="onay">Bu adresi silmek istediğine emin misin?</span>
        <BaseButton variant="metin" :disabled="pasif" @click="emit('silOnayla')">EVET, SİL</BaseButton>
        <BaseButton variant="metin" :disabled="pasif" @click="emit('silVazgec')">VAZGEÇ</BaseButton>
      </template>
      <template v-else>
        <BaseButton variant="metin" :disabled="pasif" @click="emit('duzenle')">DÜZENLE</BaseButton>
        <BaseButton variant="metin" :disabled="pasif" @click="emit('sil')">SİL</BaseButton>
      </template>
    </div>
  </article>
</template>

<style scoped>
.adres-karti {
  padding: 16px;
  border: 1px solid var(--renk-kenar);
}

p {
  margin: 0 0 3px;
  font-size: var(--yazi-kucuk);
}

.ilk {
  font-size: var(--yazi-11);
  font-weight: 700;
}

.islemler {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--bosluk-12);
  margin-top: 10px;
}

.onay {
  font-size: var(--yazi-kucuk);
}

@media (max-width: 1023px) {
  .adres-karti {
    overflow-wrap: anywhere;
  }

  .islemler .base-button {
    justify-content: center;
    min-width: 44px;
    min-height: 44px;
  }
}
</style>
