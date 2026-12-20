<script setup lang="ts">
withDefaults(
  defineProps<{
    geriYazi?: string
    devamYazi: string
    devamPasif?: boolean
    devamTip?: 'button' | 'submit'
    devamGenis?: boolean
  }>(),
  { devamPasif: false, devamTip: 'button', devamGenis: false },
)

const emit = defineEmits<{ geri: []; devam: [] }>()
</script>

<template>
  <div class="ck-alt">
    <BaseButton v-if="geriYazi" variant="metin" @click="emit('geri')">
      <BaseIcon ad="ok-sol" :boyut="16" />
      {{ geriYazi }}
    </BaseButton>
    <BaseButton
      :type="devamTip"
      variant="devam"
      class="ck-sag"
      :class="{ genis: devamGenis }"
      :disabled="devamPasif"
      @click="emit('devam')"
    >
      {{ devamYazi }}
    </BaseButton>
  </div>
</template>

<style scoped>
.ck-sag.genis {
  min-width: 190px;
}
</style>
