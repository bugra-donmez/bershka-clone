<script setup lang="ts">
import type { BaseErrorBoyut } from '~/types/atoms'

withDefaults(defineProps<{ boyut?: BaseErrorBoyut }>(), { boyut: '12' })
</script>

<template>
  <p class="base-error" :class="`base-error--${boyut}`"><slot /></p>
</template>

<style scoped>
.base-error {
  color: var(--renk-hata);
}

.base-error--11 {
  font-size: var(--yazi-11);
}

.base-error--12 {
  font-size: var(--yazi-kucuk);
}

.base-error--13 {
  font-size: var(--yazi-orta);
}
</style>
