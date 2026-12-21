<script setup lang="ts">
withDefaults(defineProps<{ etiket?: string }>(), { etiket: 'Yükleniyor' })
</script>

<template>
  <span class="base-spinner" role="status">
    <span class="base-spinner__halka" aria-hidden="true" />
    <span class="base-spinner__metin">{{ etiket }}</span>
  </span>
</template>

<style scoped>
.base-spinner {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: inherit;
}

.base-spinner__halka {
  width: var(--spinner-boyut);
  height: var(--spinner-boyut);
  border: var(--spinner-kalinlik) solid var(--renk-perde-20);
  border-top-color: currentColor;
  border-radius: 50%;
  animation: base-spinner-don var(--sure-spinner) linear infinite;
}

/* Yalnızca ekran okuyucu için */
.base-spinner__metin {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

@keyframes base-spinner-don {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .base-spinner__halka {
    animation: none;
  }
}
</style>
