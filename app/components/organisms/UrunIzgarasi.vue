<script setup lang="ts">
import type { Urun } from '~/types/urun'

// Sayfalı ürün ızgarası: ProductCard'lar ve altında sayfa numaraları. Veri çekmez; kartın
// hızlı önizleme olayını arayüz store'una bağlar.
defineProps<{ urunler: Urun[]; sayfa: number; toplamSayfa: number }>()

const arayuz = useArayuzStore()

const emit = defineEmits<{ sayfaDegisti: [sayfa: number] }>()
</script>

<template>
  <section class="izgara-alan">
    <div class="kart-izgarasi odak-grubu">
      <ProductCard v-for="u in urunler" :key="u.id" :urun="u" @onizle="arayuz.onizlemeAc" />
    </div>
    <SayfalamaKontrol :sayfa="sayfa" :toplam-sayfa="toplamSayfa" class="sayfalama" @degistir="emit('sayfaDegisti', $event)" />
  </section>
</template>

<style scoped>
.sayfalama {
  margin: var(--bosluk-xl) 0;
}
</style>
