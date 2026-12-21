// Sepet boşken /odeme'ye gelen kullanıcıyı /sepet'e yönlendirir.
// Sepet içeriği oturuma bağlı olduğu için yalnızca tarayıcıda çalışır.
// Giriş kontrolü `giris-gerekli` middleware'inde yapılır, bu yüzden ondan sonra sıralanmalıdır.
// Bekleme yardımcısı: app/utils/hazir-bekle.ts

export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return

  const sepet = useSepetStore()
  const hazir = await hazirBekle(() => sepet.hazir)

  if (hazir && sepet.liste.length === 0) return navigateTo('/sepet')
})
