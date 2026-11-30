<script setup lang="ts">
const props = defineProps<{
  modelValue: string
  etiket: string
  tip?: string
  mod?: 'numeric' | 'tel' | 'text' | 'email'
  azami?: number
  sayac?: boolean
  hata?: string
  otomatik?: string
  bicim?: (v: string) => string
}>()

const emit = defineEmits<{ 'update:modelValue': [string] }>()

function girdi(e: Event) {
  const el = e.target as HTMLInputElement
  let v = el.value
  if (props.bicim) v = props.bicim(v)
  if (props.azami) v = v.slice(0, props.azami)
  el.value = v
  emit('update:modelValue', v)
}
</script>

<template>
  <div class="alan" :class="{ hatali: !!hata }">
    <div class="kutu" :class="{ ikonlu: !!$slots.ikon }">
      <span v-if="modelValue" class="ust-etiket">{{ etiket }}</span>
      <span v-if="$slots.ikon" class="ikon"><slot name="ikon" /></span>
      <input
        :value="modelValue"
        :type="tip ?? 'text'"
        :inputmode="mod"
        :autocomplete="otomatik ?? 'off'"
        :placeholder="etiket"
        @input="girdi"
      />
    </div>
    <p v-if="sayac && azami" class="sayac">{{ modelValue.length }}/{{ azami }}</p>
    <p v-if="hata" class="mesaj">{{ hata }}</p>
  </div>
</template>

<style scoped>
.kutu {
  position: relative;
}

input {
  width: 100%;
  height: 40px;
  padding: 0 14px;
  border: 1px solid #999;
  background: #fff;
  font-size: 12px;
  letter-spacing: 0.3px;
  color: #000;
}

input:focus {
  outline: none;
  border-color: #000;
}

input::placeholder {
  color: #666;
}

.ikonlu input {
  padding-left: 44px;
}

.ikon {
  position: absolute;
  top: 0;
  left: 14px;
  display: flex;
  align-items: center;
  height: 40px;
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

.sayac {
  margin: 4px 0 0;
  font-size: 10px;
  text-align: right;
  color: #777;
}

.hatali input {
  border-color: var(--renk-hata);
}

.mesaj {
  margin: 4px 0 0;
  font-size: 11px;
  color: var(--renk-hata);
}
</style>