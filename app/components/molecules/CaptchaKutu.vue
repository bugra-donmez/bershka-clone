<script setup lang="ts">
const kod = ref('')
const HARFLER = 'abcdefghjkmnpqrstuvwxyz'

function yenile() {
  kod.value = Array.from({ length: 5 }, () => HARFLER[Math.floor(Math.random() * HARFLER.length)]).join('')
}

// Sunucuda rastgele metin üretmemek için sadece tarayıcıda
onMounted(yenile)

defineExpose({
  yenile,
  dogrula: (girilen: string) => girilen.trim().toLowerCase() === kod.value
})

const harfler = computed(() =>
  kod.value.split('').map((h, i) => ({
    h,
    x: 10 + i * 21,
    y: i % 2 ? 29 : 25,
    r: ((i * 7) % 14) - 6
  }))
)
</script>

<template>
  <div class="captcha">
    <svg width="122" height="38" viewBox="0 0 122 38" aria-label="Doğrulama resmi">
      <defs>
        <linearGradient id="cg" x1="0" x2="1">
          <stop offset="0" stop-color="#555" />
          <stop offset="0.5" stop-color="#eee" />
          <stop offset="1" stop-color="#888" />
        </linearGradient>
      </defs>
      <rect width="122" height="38" fill="url(#cg)" />
      <text
        v-for="(h, i) in harfler"
        :key="i"
        :x="h.x"
        :y="h.y"
        :transform="`rotate(${h.r} ${h.x} ${h.y})`"
        font-size="26"
        font-weight="700"
        font-family="Arial, sans-serif"
        fill="#111"
      >
        {{ h.h }}
      </text>
      <path d="M4 12 L118 29" stroke="#111" stroke-width="2" />
    </svg>

    <button type="button" class="yenile" @click="yenile">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
        <path d="M20 12a8 8 0 11-2.3-5.7M20 4v5h-5" />
      </svg>
      YENİLE
    </button>
  </div>
</template>

<style scoped>
.captcha {
  display: flex;
  align-items: center;
  gap: 40px;
}

.captcha > svg {
  border: 1px solid #999;
}

.yenile {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0;
  border: none;
  background: none;
  font-size: 11px;
  font-weight: 700;
  color: #000;
  cursor: pointer;
}

@media (max-width: 1023px) {
  .captcha {
    gap: var(--bosluk-m);
  }

  .yenile {
    min-height: 44px;
  }
}
</style>