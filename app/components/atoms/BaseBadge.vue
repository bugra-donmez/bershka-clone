<script setup lang="ts">
import type { BaseBadgeVariant } from '~/types/atoms'

withDefaults(defineProps<{ variant?: BaseBadgeVariant }>(), { variant: 'yeni' })
</script>

<template>
  <span class="base-badge" :class="`base-badge--${variant}`"><slot /></span>
</template>

<style scoped>
.base-badge {
  font-weight: 700;
}

/* Beyaz zeminli küçük etiket (NEW, kampanya) */
.base-badge--yeni {
  padding: var(--bosluk-2) var(--bosluk-5);
  background: var(--renk-zemin);
  font-size: var(--yazi-10);
}

/* Ürün kartındaki NEW etiketi */
.base-badge--kart {
  padding: var(--bosluk-4) var(--bosluk-6);
  background: var(--renk-zemin);
  color: var(--renk-ana);
  font-size: var(--yazi-11);
  letter-spacing: var(--harf-araligi-ince);
}

/* Siyah çerçeveli mini rozet (ödeme yöntemi) */
.base-badge--cerceveli {
  padding: var(--bosluk-1) var(--bosluk-4);
  border: 1px solid var(--renk-ana);
  font-size: var(--yazi-8);
}

/* Altın rengi çerçeveli mini rozet (hesap menüsü) */
.base-badge--altin {
  display: inline-block;
  margin-left: var(--bosluk-s);
  padding: var(--bosluk-1) var(--bosluk-4);
  border: 1px solid var(--renk-altin);
  font-size: var(--yazi-8);
  color: var(--renk-altin);
  vertical-align: middle;
}

/* Sayı rozeti (uygulanmış filtre sayısı) */
.base-badge--sayac {
  display: inline-block;
  min-width: var(--kutu-18);
  margin-left: var(--bosluk-6);
  padding: var(--bosluk-2) var(--bosluk-4);
  border-radius: var(--kutu-18);
  background: var(--renk-ana);
  color: var(--renk-zemin);
  font-size: var(--yazi-10);
  text-align: center;
}

/* TÜKENDİ yazısı */
.base-badge--tukendi {
  font-size: var(--yazi-kucuk);
  color: var(--renk-hata);
}
</style>
