<script setup lang="ts">
defineProps<{ adet: number; aktif: number }>()
const emit = defineEmits<{ sec: [sira: number] }>()
</script>

<template>
  <div class="gostergeler">
    <BaseButton
      v-for="i in adet"
      :key="i"
      class="gosterge"
      :class="{ secili: i - 1 === aktif }"
      :aria-label="`${i}. slayta git`"
      :aria-current="i - 1 === aktif ? 'true' : undefined"
      @click="emit('sec', i - 1)"
    >
      <span></span>
    </BaseButton>
  </div>
</template>

<style scoped>
.gostergeler {
  display: flex;
  align-items: center;
  justify-content: center;
}

.gosterge {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 24px;
  padding: 0 var(--bosluk-6);
  border: none;
  background: none;
}

.gosterge span {
  display: block;
  width: 8px;
  height: 4px;
  background: var(--renk-kutu-zemin);
  box-shadow: 0 0 2px var(--renk-perde-20);
}

.gosterge.secili span {
  width: 56px;
  background: var(--renk-zemin);
}

@media (max-width: 1023px) {
  .gosterge {
    min-width: 44px;
    height: 44px;
    padding: 0;
  }

  .gosterge.secili span {
    width: 32px;
  }
}
</style>
