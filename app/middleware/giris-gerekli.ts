// Giriş yapmamış kullanıcıyı /giris'e yönlendirir.
// Oturum bilgisi yalnızca tarayıcıda bilindiği için sunucuda çalışmaz.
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

  const kullanici = useKullaniciStore()
  const hazir = await hazirBekle(() => kullanici.hazir)

  // Oturum zaman aşımına kadar çözülmediyse yönlendirme yapma, sayfa "Yükleniyor..." gösterir
  if (hazir && !kullanici.kullanici) return navigateTo('/giris')
})
