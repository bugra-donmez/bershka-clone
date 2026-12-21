// Sepet boşken /odeme'ye gelen kullanıcıyı /sepet'e yönlendirir.
// Sepet içeriği oturuma bağlı olduğu için yalnızca tarayıcıda çalışır.
// Giriş kontrolü `giris-gerekli` middleware'inde yapılır, bu yüzden ondan sonra sıralanmalıdır.
const ZAMAN_ASIMI_MS = 5000

function hazirBekle(hazirMi: () => boolean): Promise<boolean> {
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

export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return

  const sepet = useSepetStore()
  const hazir = await hazirBekle(() => sepet.hazir)

  if (hazir && sepet.liste.length === 0) return navigateTo('/sepet')
})
