<template>
  <div class="form-sayfa">
    <slot />
  </div>
</template>

<style scoped>
.form-sayfa {
  max-width: 380px;
  margin: 40px auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
