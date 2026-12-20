<script setup lang="ts">
defineProps<{
  baslik: string
  acik: boolean
}>()

const emit = defineEmits<{ degistir: [] }>()
</script>

<template>
  <div class="madde">
    <BaseButton class="baslik" :aria-expanded="acik" @click="emit('degistir')">
      <span>{{ baslik }}</span>
      <span class="ok" :class="{ acik }"><BaseIcon ad="ok-asagi" :boyut="18" /></span>
    </BaseButton>
    <div v-if="acik" class="icerik"><slot /></div>
  </div>
</template>

<style scoped>
.madde {
  border-bottom: 1px solid var(--renk-kenar);
}

.baslik {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--bosluk-m);
  width: 100%;
  padding: var(--bosluk-m) 0;
  border: none;
  background: none;
  font-size: var(--yazi-normal);
  font-weight: 700;
  text-align: left;
  color: var(--renk-ana);
}

.ok {
  display: flex;
  transition: transform 0.2s;
}

.ok.acik {
  transform: rotate(180deg);
}

.icerik {
  padding: 0 0 var(--bosluk-m);
  font-size: var(--yazi-normal);
  line-height: 1.6;
  color: var(--renk-yazi-soluk);
}
</style>
