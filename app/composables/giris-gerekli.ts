export function useGirisGerekli() {
  const store = useKullaniciStore()

  watch(
    [() => store.hazir, () => store.kullanici],
    () => {
      if (store.hazir && !store.kullanici) navigateTo('/giris')
    },
    { immediate: true }
  )

  return store
}