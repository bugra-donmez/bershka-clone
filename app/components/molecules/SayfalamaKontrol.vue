<script setup lang="ts">
// Sayfa numaraları: önceki/sonraki ve en çok 7 öğelik pencere (başta/sonda "…" ile). Yalnızca props ve emit.
const props = defineProps<{ sayfa: number; toplamSayfa: number }>()

const emit = defineEmits<{ degistir: [sayfa: number] }>()

const ogeler = computed<Array<number | null>>(() => {
  const son = props.toplamSayfa
  if (son <= 7) return Array.from({ length: son }, (_, i) => i + 1)
  const baslangic = Math.max(2, Math.min(props.sayfa - 1, son - 3))
  const bitis = Math.min(son - 1, baslangic + 2)
  const orta = Array.from({ length: bitis - baslangic + 1 }, (_, i) => baslangic + i)
  return [1, ...(baslangic > 2 ? [null] : []), ...orta, ...(bitis < son - 1 ? [null] : []), son]
})

function git(hedef: number) {
  if (hedef >= 1 && hedef <= props.toplamSayfa && hedef !== props.sayfa) emit('degistir', hedef)
}
</script>

<template>
  <nav v-if="toplamSayfa > 1" class="sayfalama" aria-label="Sayfalar">
    <BaseButton variant="etiket" :disabled="sayfa <= 1" aria-label="Önceki sayfa" @click="git(sayfa - 1)">‹</BaseButton>

    <template v-for="(oge, sira) in ogeler" :key="sira">
      <span v-if="oge === null" class="bosluk" aria-hidden="true">…</span>
      <BaseButton
        v-else
        variant="etiket"
        :aktif="oge === sayfa"
        :aria-current="oge === sayfa ? 'page' : undefined"
        :aria-label="`Sayfa ${oge}`"
        @click="git(oge)"
      >
        {{ oge }}
      </BaseButton>
    </template>

    <BaseButton variant="etiket" :disabled="sayfa >= toplamSayfa" aria-label="Sonraki sayfa" @click="git(sayfa + 1)">›</BaseButton>
  </nav>
</template>

<style scoped>
.sayfalama {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--bosluk-s);
}

.bosluk {
  padding: 0 var(--bosluk-4);
  color: var(--renk-yazi-soluk);
}

/* Küçük ekran: 44px hedefler; sığmayan numaralar alt satıra sarar */
@media (max-width: 1023px) {
  .sayfalama {
    gap: var(--bosluk-4);
  }

  .sayfalama .base-button {
    min-width: 44px;
    min-height: 44px;
    padding: 0 var(--bosluk-s);
  }
}
</style>
