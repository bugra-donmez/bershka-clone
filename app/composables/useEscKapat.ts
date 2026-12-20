// Esc tuşuna basılınca kapat işlevini çağırır. etkin verilirse yalnızca true iken çalışır.
// Dinleyici mount'ta eklenir, bileşen kalkınca silinir.
export function useEscKapat(kapat: () => void, etkin: () => boolean = () => true) {
  function tusBasildi(e: KeyboardEvent) {
    if (e.key === 'Escape' && etkin()) kapat()
  }

  onMounted(() => window.addEventListener('keydown', tusBasildi))
  onUnmounted(() => window.removeEventListener('keydown', tusBasildi))
}
