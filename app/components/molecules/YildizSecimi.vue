<script setup lang="ts">
// Puan seçimi (1-5): radiogroup. Klavye: ← ↓ azaltır, → ↑ artırır, Home/End uçlara gider. Yalnızca props ve emit.
const model = defineModel<number>({ default: 0 })

defineProps<{
  etiket: string
  hata?: string
}>()

const kap = ref<HTMLElement | null>(null)

function sec(n: number) {
  model.value = Math.min(5, Math.max(1, n))
  nextTick(() => kap.value?.querySelectorAll<HTMLButtonElement>('button')[model.value - 1]?.focus())
}

function tus(e: KeyboardEvent) {
  const anahtarlar: Record<string, number> = {
    ArrowRight: model.value + 1,
    ArrowUp: model.value + 1,
    ArrowLeft: (model.value || 2) - 1,
    ArrowDown: (model.value || 2) - 1,
    Home: 1,
    End: 5
  }
  const hedef = anahtarlar[e.key]
  if (hedef === undefined) return
  e.preventDefault()
  sec(hedef)
}
</script>

<template>
  <div class="yildiz-secimi">
    <p class="etiket">{{ etiket }}</p>
    <div ref="kap" class="yildizlar" role="radiogroup" :aria-label="etiket" @keydown="tus">
      <button
        v-for="n in 5"
        :key="n"
        type="button"
        role="radio"
        class="yildiz"
        :class="{ dolu: n <= model }"
        :aria-checked="n === model"
        :aria-label="`${n} yıldız`"
        :tabindex="n === (model || 1) ? 0 : -1"
        @click="sec(n)"
      >
        ★
      </button>
    </div>
    <BaseError v-if="hata" boyut="11" class="mesaj">{{ hata }}</BaseError>
  </div>
</template>

<style scoped>
.etiket {
  margin: 0 0 var(--bosluk-6);
  font-size: var(--yazi-kucuk);
  font-weight: 700;
  letter-spacing: var(--harf-araligi-ince);
}

.yildizlar {
  display: flex;
  gap: var(--bosluk-4);
}

.yildiz {
  padding: 0;
  border: none;
  background: none;
  font-size: 28px;
  line-height: 1;
  color: var(--renk-kenar-koyu);
  cursor: pointer;
}

.yildiz.dolu {
  color: var(--renk-ana);
}

.yildiz:focus-visible {
  outline: 2px solid var(--renk-ana);
  outline-offset: var(--bosluk-2);
}

.mesaj {
  margin: var(--bosluk-4) 0 0;
}

@media (max-width: 1023px) {
  .yildiz {
    min-width: 44px;
    min-height: 44px;
  }
}
</style>
