import type { Ref } from 'vue'

// Bileşen tarayıcıda mount olunca true olan ref. Kalıcı store'dan (localStorage) gelen
// değerler sunucuda yoktur; bu ref true olana kadar varsayılan değer çizilirse sunucu ve
// tarayıcının ilk çizimi aynı olur (hidrasyon uyuşmazlığı çıkmaz).
// Hidrasyon bittikten sonra oluşan bileşenlerde (sayfa geçişi, sonsuz kaydırma) uyuşmazlık
// riski olmadığı için ref baştan true başlar, böylece bir kare yanlış değer çizilmez.
export function useIstemciHazir(): Ref<boolean> {
  const nuxtApp = useNuxtApp()
  const hazir = ref(Boolean(import.meta.client && !nuxtApp.isHydrating))
  onMounted(() => {
    hazir.value = true
  })
  return hazir
}
