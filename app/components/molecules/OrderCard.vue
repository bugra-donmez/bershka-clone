<script setup lang="ts">
defineProps<{
  baslik: string
  durum: string
  no: string
  toplam: string
}>()
</script>

<template>
  <article class="order-card">
    <div class="baslik">
      <span>{{ baslik }}</span>
      <b>{{ durum }}</b>
    </div>
    <p class="no">Sipariş no: {{ no }}</p>

    <div class="urunler">
      <slot />
    </div>

    <div class="alt-satir">
      <b>{{ toplam }}</b>
      <slot name="islemler" />
    </div>
    <slot name="alt" />
  </article>
</template>

<style scoped>
.order-card {
  margin-bottom: 20px;
  padding: var(--bosluk-18);
  border: 1px solid var(--renk-kenar);
}

.baslik {
  display: flex;
  justify-content: space-between;
  font-size: var(--yazi-kucuk);
}

.no {
  margin: var(--bosluk-4) 0 var(--bosluk-14);
  font-size: var(--yazi-11);
  color: var(--renk-soluk);
}

.urunler {
  display: flex;
  flex-direction: column;
  gap: var(--bosluk-10);
}

.alt-satir {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: var(--bosluk-14);
  padding-top: var(--bosluk-12);
  border-top: 1px solid var(--renk-kenar);
  font-size: var(--yazi-orta);
}

@media (max-width: 1023px) {
  .baslik,
  .alt-satir {
    flex-wrap: wrap;
    gap: var(--bosluk-s);
  }

  .no {
    overflow-wrap: anywhere;
  }
}
</style>
