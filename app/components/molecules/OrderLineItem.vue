<script setup lang="ts">
withDefaults(
  defineProps<{
    gorsel: string
    ad: string
    beden: string
    renk: string
    adet: number
    variant?: 'kart' | 'detay'
  }>(),
  { variant: 'kart' },
)
</script>

<template>
  <div class="order-line" :class="`order-line--${variant}`">
    <BaseImage :src="gorsel" :alt="ad" zemin />
    <div class="bilgi">
      <p class="ad">{{ ad.toLocaleUpperCase('tr') }}</p>
      <p class="alt">{{ beden }} · {{ renk.toLocaleUpperCase('tr') }} · {{ adet }} ADET</p>
    </div>
    <slot />
  </div>
</template>

<style scoped>
.order-line {
  display: flex;
}

/* Sipariş kartındaki küçük satır (siparişlerim, iadeler) */
.order-line--kart {
  gap: var(--bosluk-12);
}

.order-line--kart img {
  width: 48px;
  height: 66px;
}

/* Sipariş ayrıntı sayfasındaki satır, sağda fiyat slotu */
.order-line--detay {
  align-items: center;
  gap: var(--bosluk-14);
  padding: var(--bosluk-12) 0;
  border-top: 1px solid var(--renk-kenar);
}

.order-line--detay img {
  width: 56px;
  height: 78px;
}

.order-line--detay .bilgi {
  flex: 1;
}

p {
  margin: 0;
  font-size: var(--yazi-11);
}

.ad {
  font-weight: 700;
}

.alt {
  margin-top: var(--bosluk-4);
  color: var(--renk-soluk);
}

@media (max-width: 1023px) {
  img {
    flex: 0 0 auto;
  }

  .bilgi {
    min-width: 0;
    overflow-wrap: anywhere;
  }
}
</style>
