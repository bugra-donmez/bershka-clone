<script setup lang="ts">
defineProps<{
  secenekler: string[]
  secili: string
  tukenler: string[]
}>()

const emit = defineEmits<{ sec: [string]; tukenTikla: [string] }>()
</script>

<template>
  <div class="size-selector">
    <div v-for="b in secenekler" :key="b" class="oge">
      <button
        type="button"
        class="beden"
        :class="{ secili: secili === b, tukendi: tukenler.includes(b) }"
        @click.stop="tukenler.includes(b) ? emit('tukenTikla', b) : emit('sec', b)"
      >
        {{ b }}
        <svg
          v-if="tukenler.includes(b)"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="14" />
          <path d="M3 6l9 7 9-7" />
        </svg>
      </button>

      <slot name="balon" :deger="b" />
    </div>
  </div>
</template>

<style scoped>
.size-selector {
  display: flex;
  flex-wrap: wrap;
  gap: 2px 6px;
  margin: var(--bosluk-10) 0 var(--bosluk-m);
}

.oge {
  position: relative;
}

.beden {
  display: inline-flex;
  align-items: center;
  gap: var(--bosluk-6);
  padding: var(--bosluk-6) var(--bosluk-10);
  border: 1px solid transparent;
  background: none;
  font-size: var(--yazi-orta);
  font-weight: 700;
  color: var(--renk-ana);
  cursor: pointer;
}

.beden.secili {
  border-color: var(--renk-ana);
}

.beden.tukendi {
  color: var(--renk-pasif-acik);
}

@media (max-width: 1023px) {
  /* Stok balonu düğmeye değil satırın tamamına göre yerleşir: kenarda taşmaz */
  .size-selector {
    position: relative;
  }

  .oge {
    position: static;
  }

  .beden {
    justify-content: center;
    min-width: 44px;
    min-height: 44px;
  }

  .beden.tukendi {
    color: var(--renk-soluk);
  }
}
</style>
