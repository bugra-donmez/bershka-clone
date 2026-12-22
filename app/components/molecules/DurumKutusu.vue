<script setup lang="ts">
// Boş ve hata durumları için ortak kutu: başlık, açıklama, isteğe bağlı eylem düğmesi.
withDefaults(defineProps<{ baslik: string; aciklama?: string; dugme?: string; hata?: boolean }>(), {
  aciklama: '',
  dugme: '',
  hata: false
})

const emit = defineEmits<{ eylem: [] }>()
</script>

<template>
  <section class="durum-kutusu" :role="hata ? 'alert' : undefined">
    <h2>{{ baslik }}</h2>
    <p v-if="aciklama">{{ aciklama }}</p>
    <BaseButton v-if="dugme" variant="cerceveli" @click="emit('eylem')">{{ dugme }}</BaseButton>
  </section>
</template>

<style scoped>
.durum-kutusu {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--bosluk-12);
  padding: 64px var(--bosluk-l);
  text-align: center;
}

h2 {
  margin: 0;
  font-size: var(--yazi-buyuk);
  font-weight: 700;
}

p {
  max-width: 320px;
  margin: 0;
  font-size: var(--yazi-orta);
  line-height: 1.5;
}

@media (max-width: 1023px) {
  .durum-kutusu .base-button {
    min-height: 44px;
  }
}

@media (max-width: 767px) {
  .durum-kutusu {
    padding: var(--bosluk-xl) var(--bosluk-12);
    overflow-wrap: anywhere;
  }
}
</style>
