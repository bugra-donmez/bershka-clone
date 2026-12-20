<script setup lang="ts">
// girisli ise hesap bağlantısı, değilse oturum açma düğmesi
defineProps<{ girisli: boolean; ad?: string }>()
const emit = defineEmits<{ giris: [] }>()
</script>

<template>
  <NuxtLink v-if="girisli" to="/hesap">
    <BaseDot :boyut="20" />
    {{ ad }}
  </NuxtLink>
  <button v-else type="button" @click="emit('giris')">
    <BaseDot :boyut="20" />
    OTURUM AÇ
  </button>
</template>
