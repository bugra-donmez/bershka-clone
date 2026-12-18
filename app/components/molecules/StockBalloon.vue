<script setup lang="ts">
defineProps<{ haberVerildi?: boolean }>()
const emit = defineEmits<{ haber: []; benzer: [] }>()
</script>

<template>
  <div class="balon" @click.stop>
    <p>Yakında stokta olacak!</p>
    <div class="butonlar">
      <button type="button" @click="emit('haber')">
        {{ haberVerildi ? 'Haber vereceğiz ✓' : 'Bana haber ver' }}
      </button>
      <button type="button" @click="emit('benzer')">Benzer ürünleri gör</button>
    </div>
  </div>
</template>

<style scoped>
.balon {
  position: absolute;
  top: calc(100% + 10px);
  left: 50%;
  z-index: 5;
  width: 268px;
  padding: 12px 14px 14px;
  background: #fff;
  text-align: center;
  transform: translateX(-50%);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.12);
}

.balon::before {
  content: '';
  position: absolute;
  top: -5px;
  left: 50%;
  width: 10px;
  height: 10px;
  background: #fff;
  transform: translateX(-50%) rotate(45deg);
}

p {
  margin: 0 0 10px;
  font-size: 13px;
  color: #777;
}

.butonlar {
  display: flex;
  justify-content: center;
  gap: 16px;
}

button {
  padding: 0;
  border: none;
  background: none;
  font-size: 13px;
  font-weight: 700;
  color: #000;
  cursor: pointer;
}
</style>