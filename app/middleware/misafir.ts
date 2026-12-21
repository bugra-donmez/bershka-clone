// Giriş yapmış kullanıcıyı /giris ve /kayit sayfalarından /hesap'a yönlendirir.
// Oturum bilgisi yalnızca tarayıcıda bilindiği için sunucuda çalışmaz.
// Bekleme yardımcısı: app/utils/hazir-bekle.ts

export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return

  const kullanici = useKullaniciStore()
  const hazir = await hazirBekle(() => kullanici.hazir)

  if (hazir && kullanici.kullanici) return navigateTo('/hesap')
})
