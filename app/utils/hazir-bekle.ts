// Bir koşul true olana kadar bekler. Zaman aşımında false döner.
// Route middleware'ler oturum ya da sepet hazır olana kadar bunu kullanır.
const ZAMAN_ASIMI_MS = 5000

export function hazirBekle(hazirMi: () => boolean): Promise<boolean> {
  if (hazirMi()) return Promise.resolve(true)

  return new Promise<boolean>((coz) => {
    const durdur = watch(hazirMi, (hazir) => {
      if (!hazir) return
      clearTimeout(zamanlayici)
      durdur()
      coz(true)
    })
    const zamanlayici = setTimeout(() => {
      durdur()
      coz(false)
    }, ZAMAN_ASIMI_MS)
  })
}
