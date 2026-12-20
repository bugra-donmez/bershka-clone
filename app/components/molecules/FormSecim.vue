<script setup lang="ts">
const model = defineModel<string>({ default: '' })

defineProps<{
  etiket: string
  secenekler: { deger: string; ad: string }[]
  hata?: string
}>()
</script>

<template>
  <div class="alan">
    <div class="kutu">
      <span v-if="model" class="ust-etiket">{{ etiket }}</span>
      <BaseSelect v-model="model" :hata="!!hata">
        <option value="" disabled>{{ etiket }}</option>
        <option v-for="s in secenekler" :key="s.deger" :value="s.deger">{{ s.ad }}</option>
      </BaseSelect>
    </div>
    <p v-if="hata" class="mesaj">{{ hata }}</p>
  </div>
</template>

<style scoped>
.kutu {
  position: relative;
}

.ust-etiket {
  position: absolute;
  top: -6px;
  left: 10px;
  z-index: 1;
  padding: 0 4px;
  background: #fff;
  font-size: 9px;
  letter-spacing: 0.3px;
  color: #444;
}

.mesaj {
  margin: 4px 0 0;
  font-size: 11px;
  color: var(--renk-hata);
}
</style>
