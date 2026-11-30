import type { Urun } from '~/types/urun'

export function useSepeteEkle() {
  const sepet = useSepetStore()
  const arayuz = useArayuzStore()

  return (urun: Urun, beden: string) => {
    sepet.ekle(urun, beden, urun.renk)
    arayuz.sepetPaneliAc(urun, beden)
  }
}