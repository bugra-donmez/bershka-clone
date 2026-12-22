<script setup lang="ts">
const kullanici = useKullaniciStore()
const profil = useProfilStore()

watch(
  () => kullanici.kullanici,
  (k) => {
    if (k) profil.yukle()
    else profil.sifirla()
  },
  { immediate: true }
)
</script>

<template>
  <p v-if="!kullanici.hazir || !kullanici.kullanici" class="yukleniyor">Yükleniyor...</p>

  <div v-else class="kabuk">
    <AccountSidebar />

    <section class="sag">
      <slot />
    </section>
  </div>
</template>

<style scoped>
.yukleniyor {
  padding: 64px 24px;
  font-size: 13px;
  color: #777;
}

.kabuk {
  display: grid;
  grid-template-columns: 390px minmax(0, 1fr);
  gap: 20px;
  width: min(1320px, calc(100% - 64px));
  margin: 0 auto;
  padding: 36px 0 96px;
}

.sag {
  min-width: 0;
  max-width: 990px;
}

/* Küçük ekran: menü üstte sekme çubuğu, içerik altında */
@media (max-width: 1023px) {
  .kabuk {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--bosluk-m);
    width: calc(100% - 32px);
    padding: var(--bosluk-m) 0 var(--bosluk-xl);
  }

  .kabuk > * {
    min-width: 0;
  }
}
</style>
