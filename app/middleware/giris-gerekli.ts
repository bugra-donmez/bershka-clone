// Giriş yapmamış kullanıcıyı /giris'e yönlendirir.
// Oturum bilgisi yalnızca tarayıcıda bilindiği için sunucuda çalışmaz.
// Bekleme yardımcısı: app/utils/hazir-bekle.ts

export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return

  const kullanici = useKullaniciStore()
  const hazir = await hazirBekle(() => kullanici.hazir)

  // Oturum zaman aşımına kadar çözülmediyse yönlendirme yapma, sayfa "Yükleniyor..." gösterir
  if (hazir && !kullanici.kullanici) return navigateTo('/giris')
})
