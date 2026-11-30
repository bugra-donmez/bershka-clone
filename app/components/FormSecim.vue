<script setup lang="ts">
defineProps<{
  modelValue: string
  etiket: string
  secenekler: { deger: string; ad: string }[]
  hata?: string
}>()

const emit = defineEmits<{ 'update:modelValue': [string] }>()

function degisti(e: Event) {
  emit('update:modelValue', (e.target as HTMLSelectElement).value)
}
</script>

<template>
  <div class="alan" :class="{ hatali: !!hata }">
    <div class="kutu">
      <span v-if="modelValue" class="ust-etiket">{{ etiket }}</span>
      <select :value="modelValue" @change="degisti">
        <option value="" disabled>{{ etiket }}</option>
        <option v-for="s in secenekler" :key="s.deger" :value="s.deger">{{ s.ad }}</option>
      </select>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true">
        <path d="M5 9l7 7 7-7" />
      </svg>
    </div>
    <p v-if="hata" class="mesaj">{{ hata }}</p>
  </div>
</template>

<style scoped>
.kutu {
  position: relative;
}

select {
  width: 100%;
  height: 40px;
  padding: 0 34px 0 14px;
  border: 1px solid #999;
  background: #fff;
  font-size: 12px;
  letter-spacing: 0.3px;
  color: #000;
  appearance: none;
  cursor: pointer;
}

select:focus {
  outline: none;
  border-color: #000;
}

select:invalid,
select:has(option[value='']:checked) {
  color: #666;
}

svg {
  position: absolute;
  top: 13px;
  right: 12px;
  pointer-events: none;
}

.ust-etiket {
  position: absolute;
  top: -6px;
  left: 10px;
  padding: 0 4px;
  background: #fff;
  font-size: 9px;
  letter-spacing: 0.3px;
  color: #444;
}

.hatali select {
  border-color: var(--renk-hata);
}

.mesaj {
  margin: 4px 0 0;
  font-size: 11px;
  color: var(--renk-hata);
}
</style>