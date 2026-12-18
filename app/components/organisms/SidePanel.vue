<script setup lang="ts">
const props = defineProps<{ acik: boolean; baslik: string }>()
const emit = defineEmits<{ kapat: [] }>()

function escKapat(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.acik) emit('kapat')
}

onMounted(() => window.addEventListener('keydown', escKapat))
onUnmounted(() => window.removeEventListener('keydown', escKapat))
</script>

<template>
  <Transition name="yan">
    <div v-if="acik" class="kaplama" @click.self="emit('kapat')">
      <aside class="panel" role="dialog" :aria-label="baslik">
        <header>
          <span>{{ baslik }}</span>
          <button type="button" aria-label="Kapat" @click="emit('kapat')">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <path d="M4 4l16 16M20 4L4 20" />
            </svg>
          </button>
        </header>

        <div class="govde">
          <slot />
        </div>
      </aside>
    </div>
  </Transition>
</template>

<style scoped>
.kaplama {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  justify-content: flex-end;
  background: rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(20px);
}

.panel {
  width: min(100%, 615px);
  height: 100%;
  overflow-y: auto;
  background: #fff;
}

header {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 50px;
  border-bottom: 1px solid var(--renk-kenar);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.3px;
}

header button {
  position: absolute;
  top: 0;
  right: 16px;
  height: 100%;
  padding: 0;
  border: none;
  background: none;
  color: #000;
  cursor: pointer;
}

.govde {
  padding: 22px 16px 32px;
}

.yan-enter-active,
.yan-leave-active {
  transition: opacity 0.25s;
}

.yan-enter-active .panel,
.yan-leave-active .panel {
  transition: transform 0.25s;
}

.yan-enter-from,
.yan-leave-to {
  opacity: 0;
}

.yan-enter-from .panel,
.yan-leave-to .panel {
  transform: translateX(40px);
}
</style>