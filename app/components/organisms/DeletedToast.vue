<script setup lang="ts">
const arayuz = useArayuzStore()
const sepet = useSepetStore()
const favori = useFavoriStore()

let zaman: ReturnType<typeof setTimeout> | undefined

// Her yeni silmede 6 saniyelik sayaç yeniden başlar
watch(
  () => arayuz.silindi,
  (s) => {
    clearTimeout(zaman)
    if (s) zaman = setTimeout(() => arayuz.silindiKapat(), 6000)
  }
)

function geriAl() {
  const s = arayuz.silindi
  if (!s) return

  if (s.tur === 'sepet' && s.kalem) sepet.kalemEkle(s.kalem)
  if (s.tur === 'favori' && s.urunId !== undefined) favori.degistir(s.urunId)

  arayuz.silindiKapat()
}

onUnmounted(() => clearTimeout(zaman))
</script>

<template>
  <Transition name="silindi">
    <div v-if="arayuz.silindi" class="cubuk" role="status">
      <BaseImage :src="arayuz.silindi.gorsel" alt="" />
      <span>Ürün silindi</span>
      <button type="button" @click="geriAl">GERİ AL</button>
    </div>
  </Transition>
</template>

<style scoped>
.cubuk {
  position: fixed;
  left: 50%;
  bottom: 28px;
  z-index: 120;
  display: flex;
  align-items: center;
  gap: 14px;
  width: min(525px, calc(100% - 32px));
  height: 60px;
  padding: 0 24px 0 16px;
  background: #000;
  color: #fff;
  font-size: 14px;
  transform: translateX(-50%);
}

img {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #fff;
}

span {
  flex: 1;
}

button {
  padding: 0;
  border: none;
  background: none;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.3px;
  color: #fff;
  cursor: pointer;
}

.silindi-enter-active,
.silindi-leave-active {
  transition: opacity 0.25s, transform 0.25s;
}

.silindi-enter-from,
.silindi-leave-to {
  opacity: 0;
  transform: translate(-50%, 12px);
}

@media (max-width: 1023px) {
  .cubuk {
    bottom: var(--bosluk-m);
    padding-right: var(--bosluk-s);
  }

  button {
    min-width: 72px;
    min-height: 44px;
  }
}
</style>