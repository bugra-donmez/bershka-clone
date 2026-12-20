<script setup lang="ts">
const model = defineModel<string>({ default: '' })

defineProps<{
  etiket: string
  hata?: string
  satir?: number
}>()
</script>

<template>
  <div class="alan">
    <div class="kutu">
      <span v-if="model" class="ust-etiket">{{ etiket }}</span>
      <BaseTextarea v-model="model" variant="alan" :placeholder="etiket" :satir="satir" :hata="!!hata" />
    </div>
    <BaseError v-if="hata" boyut="11" class="mesaj">{{ hata }}</BaseError>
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
  padding: 0 var(--bosluk-4);
  background: var(--renk-zemin);
  font-size: 9px;
  letter-spacing: var(--harf-araligi-ince);
  color: #444;
}

.mesaj {
  margin: var(--bosluk-4) 0 0;
}
</style>
