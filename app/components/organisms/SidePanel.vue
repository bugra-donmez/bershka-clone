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
    <BaseOverlay v-if="acik" @click.self="emit('kapat')">
      <aside class="panel" role="dialog" :aria-label="baslik">
        <header>
          <span>{{ baslik }}</span>
          <BaseButton variant="ikon" aria-label="Kapat" @click="emit('kapat')">
            <BaseIcon ad="kapat" :kalinlik="2.2" />
          </BaseButton>
        </header>

        <div class="govde">
          <slot />
        </div>
      </aside>
    </BaseOverlay>
  </Transition>
</template>

<style scoped>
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