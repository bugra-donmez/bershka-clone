<script setup lang="ts">
const favori = useFavoriStore()
const arayuz = useArayuzStore()

let zamanlayici: ReturnType<typeof setInterval>

// Süresi dolan misafir favorilerini arka planda siler
onMounted(() => {
  favori.sureKontrol()
  zamanlayici = setInterval(() => favori.sureKontrol(), 15000)
})

onUnmounted(() => clearInterval(zamanlayici))

function paneleGit(gorunum: 'giris' | 'kayit') {
  favori.uyari = false
  arayuz.hesapAc(gorunum)
}
</script>

<template>
  <Transition name="toast">
    <div v-if="favori.uyari" class="toast">
      <span>
        Favorilerin kaydedilmedi, 15 dk içinde silinecek.
        <button type="button" class="link" @click="paneleGit('giris')">Giriş yap</button> ya da
        <button type="button" class="link" @click="paneleGit('kayit')">kayıt ol</button>.
      </span>
      <button type="button" aria-label="Kapat" @click="favori.uyari = false">×</button>
    </div>
  </Transition>
</template>

<style scoped>
.toast {
  position: fixed;
  top: calc(var(--header-yukseklik) + 12px);
  left: 50%;
  transform: translateX(-50%);
  z-index: 100;
  display: flex;
  align-items: center;
  gap: 16px;
  max-width: 90vw;
  padding: 12px 16px;
  background: #000;
  color: #fff;
  font-size: 13px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
}

.toast button {
  border: none;
  background: none;
  color: #fff;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
  padding: 0;
}

.toast .link {
  font-size: 13px;
  font-weight: 700;
  text-decoration: underline;
}

.toast-enter-active,
.toast-leave-active {
  transition: opacity 0.25s, transform 0.25s;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, -12px);
}

/* left: 50% mobilde genişliği yarıya sıkıştırır; kenarlardan yerleştirilir */
@media (max-width: 767px) {
  .toast {
    left: var(--bosluk-m);
    right: var(--bosluk-m);
    max-width: none;
    justify-content: space-between;
    transform: none;
  }

  .toast > button {
    flex: 0 0 44px;
    height: 44px;
  }

  .toast-enter-from,
  .toast-leave-to {
    transform: translateY(-12px);
  }
}
</style>
