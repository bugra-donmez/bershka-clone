import type { Ref } from 'vue'

const ODAKLANABILIR = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

// Pencere (dialog) odak yönetimi tek yerde: açılınca ilk öğeye odak, Tab/Shift+Tab odağı
// pencerede döndürür, arka plan kaydırması kilitlenir, kapanınca açılmadan önceki öğeye odak
// döner ve kilit kalkar; bileşen açıkken kaldırılırsa kilit yine kalkar.
// `kutu`: pencerenin kök öğesi (v-if'li olabilir; açılışta nextTick ile beklenir).
// `ilkOdak`: açılışta odaklanacak öğenin seçicisi; verilmezse ilk odaklanabilir öğe.
// Dönen `tusBasildi` pencere öğesine `@keydown` ile bağlanır.
export function useDialogOdak(
  kutu: Ref<HTMLElement | null>,
  acik: () => boolean,
  ilkOdak?: string
) {
  let tetikleyici: HTMLElement | null = null
  let oncekiKaydirma = ''

  function kaydirmayiKilitle(kilit: boolean) {
    if (kilit) {
      oncekiKaydirma = document.body.style.overflow
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = oncekiKaydirma
    }
  }

  watch(acik, async (a) => {
    if (a) {
      tetikleyici = document.activeElement instanceof HTMLElement ? document.activeElement : null
      kaydirmayiKilitle(true)
      await nextTick()
      const hedef = ilkOdak
        ? kutu.value?.querySelector<HTMLElement>(ilkOdak)
        : kutu.value?.querySelector<HTMLElement>(ODAKLANABILIR)
      hedef?.focus()
    } else {
      kaydirmayiKilitle(false)
      tetikleyici?.focus()
      tetikleyici = null
    }
  })

  // Tab odağı pencerenin dışına kaçırmaz
  function tusBasildi(e: KeyboardEvent) {
    if (e.key !== 'Tab' || !kutu.value) return
    const ogeler = Array.from(kutu.value.querySelectorAll<HTMLElement>(ODAKLANABILIR))
    const ilk = ogeler[0]
    const son = ogeler[ogeler.length - 1]
    if (!ilk || !son) return

    const aktif = document.activeElement
    if (e.shiftKey && (aktif === ilk || !kutu.value.contains(aktif))) {
      e.preventDefault()
      son.focus()
    } else if (!e.shiftKey && (aktif === son || !kutu.value.contains(aktif))) {
      e.preventDefault()
      ilk.focus()
    }
  }

  onUnmounted(() => {
    if (acik()) kaydirmayiKilitle(false)
  })

  return { tusBasildi }
}
