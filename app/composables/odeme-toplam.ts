import { kargoUcreti } from '~/utils/teslimat'

export function useOdemeToplam() {
  const sepet = useSepetStore()
  const odeme = useOdemeStore()

  const alt = computed(() => sepet.toplamFiyat)
  const kargo = computed(() => (odeme.yontem ? kargoUcreti(odeme.yontem, alt.value) : 0))
  const toplam = computed(() => alt.value + kargo.value)

  return { alt, kargo, toplam }
}