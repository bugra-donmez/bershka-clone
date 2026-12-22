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

@media (max-width: 1023px) {
  .ck-alt .base-button {
    min-height: 44px;
  }
}

/* Mobil: onay düğmesi üstte tam genişlik, geri bağlantısı altında */
@media (max-width: 767px) {
  .ck-alt {
    flex-direction: column-reverse;
    align-items: stretch;
    gap: var(--bosluk-s);
    padding: var(--bosluk-xl) 0;
  }

  .ck-alt .base-button {
    justify-content: center;
  }

  .ck-sag {
    width: 100%;
    margin-left: 0;
  }
}
</style>
