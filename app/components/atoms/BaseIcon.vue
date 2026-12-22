<script setup lang="ts">
import type { BaseIconAd } from '~/types/atoms'

withDefaults(defineProps<{ ad: BaseIconAd; boyut?: number; kalinlik?: number }>(), {
  boyut: 20,
  kalinlik: 2,
})

// Tek yollu çizgi ikonlar (24x24 çizim alanı)
const YOLLAR: Partial<Record<BaseIconAd, string>> = {
  kapat: 'M4 4l16 16M20 4L4 20',
  'ok-sol': 'M20 12H4M10 6l-6 6 6 6',
  'ok-sag': 'M4 12h16M14 6l6 6-6 6',
  kalem: 'M4 20l4-1 11-11-3-3L5 16l-1 4z',
  'ok-asagi': 'M5 9l7 7 7-7',
  'ok-sol-ince': 'M15 5l-7 7 7 7',
  'ok-sag-ince': 'M9 5l7 7-7 7',
  menu: 'M3 6h18M3 12h18M3 18h18',
  oynat: 'M8 5l11 7-11 7z',
  duraklat: 'M8 5v14M16 5v14',
  favori: 'M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z',
}
</script>

<template>
  <svg
    :width="boyut"
    :height="boyut"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    :stroke-width="kalinlik"
    aria-hidden="true"
  >
    <template v-if="ad === 'ara'">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </template>
    <template v-else-if="ad === 'goz'">
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" fill="currentColor" />
    </template>
    <path v-else :d="YOLLAR[ad]" />
  </svg>
</template>
