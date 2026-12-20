<script setup lang="ts">
withDefaults(
  defineProps<{
    etiket: string
    deger: string
    not?: string
    buyuk?: boolean
    variant?: 'ozet' | 'siparis' | 'sepet'
  }>(),
  { variant: 'ozet', buyuk: false },
)
</script>

<template>
  <div class="summary-row" :class="[`summary-row--${variant}`, { 'summary-row--buyuk': buyuk }]">
    <span>{{ etiket }}<template v-if="not"> <small>{{ not }}</small></template></span>
    <b>{{ deger }}</b>
  </div>
</template>

<style scoped>
.summary-row {
  display: flex;
  justify-content: space-between;
}

/* Ödeme sayfasındaki sağ özet */
.summary-row--ozet {
  margin-bottom: var(--bosluk-10);
  font-size: var(--yazi-10);
}

.summary-row--ozet.summary-row--buyuk {
  margin: 20px 0 0;
  font-size: var(--yazi-orta);
  font-weight: 700;
}

.summary-row--ozet small {
  font-size: var(--yazi-10);
  font-weight: 400;
  color: var(--renk-soluk);
}

.summary-row--ozet b {
  font-weight: 700;
}

/* Sipariş alındı sayfasındaki toplamlar */
.summary-row--siparis {
  margin-bottom: var(--bosluk-s);
  font-size: var(--yazi-11);
}

.summary-row--siparis.summary-row--buyuk {
  margin-top: var(--bosluk-12);
  font-size: var(--yazi-normal);
  font-weight: 700;
}

/* Sepet sayfasındaki toplam */
.summary-row--sepet {
  align-items: baseline;
  margin-bottom: 22px;
  font-size: 15px;
}

.summary-row--sepet > span {
  font-weight: 700;
}

.summary-row--sepet small {
  font-size: var(--yazi-kucuk);
  font-weight: 400;
  color: var(--renk-soluk);
}

.summary-row--sepet b {
  font-size: var(--yazi-buyuk);
}
</style>
