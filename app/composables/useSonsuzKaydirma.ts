import type { Ref } from 'vue'

// Sonsuz kaydırma: listenin sonundaki görünmez öğe (sentinel) ekrana girince
// görünen öğe sayısını adim kadar artırır.
export function useSonsuzKaydirma(sentinel: Ref<HTMLElement | null>, adim = 12) {
  const gorunenSayi = ref(adim)
  let gozlemci: IntersectionObserver | null = null

  onMounted(() => {
    gozlemci = new IntersectionObserver(
      async (kayitlar) => {
        if (!kayitlar[0]?.isIntersecting) return
        gozlemci?.disconnect()
        gorunenSayi.value += adim
        await nextTick()
        if (sentinel.value) gozlemci?.observe(sentinel.value)
      },
      { rootMargin: '400px' }
    )
    if (sentinel.value) gozlemci.observe(sentinel.value)
  })

  onUnmounted(() => gozlemci?.disconnect())

  watch(
    sentinel,
    (el) => {
      gozlemci?.disconnect()
      if (el) gozlemci?.observe(el)
    },
    { flush: 'post' }
  )

  // Liste değişince baştan başlamak için
  function basaDon() {
    gorunenSayi.value = adim
  }

  return { gorunenSayi, basaDon }
}
