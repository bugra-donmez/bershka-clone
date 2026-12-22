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

@media (max-width: 767px) {
  .form-sayfa {
    margin: var(--bosluk-s) auto;
  }
}
</style>
