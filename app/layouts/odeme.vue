<template>
  <div class="kabuk">
    <header>
      <NuxtLink to="/" class="logo">BERSHKA</NuxtLink>
    </header>

    <slot />
  </div>
</template>

<style scoped>
header {
  display: flex;
  align-items: center;
  height: 36px;
  padding: 0 28px;
  border-bottom: 1px solid #000;
  background: #fff;
}

.logo {
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.5px;
  line-height: 1;
  color: #000;
  text-decoration: none;
}

@media (max-width: 1023px) {
  header {
    height: var(--header-yukseklik);
    padding: 0 var(--bosluk-m);
  }

  .logo {
    display: flex;
    align-items: center;
    min-height: 44px;
  }
}
</style>