export type TeslimatAnahtari = 'magaza' | 'standart' | 'nokta'

export interface TeslimatSecenegi {
  anahtar: TeslimatAnahtari
  baslik: string
  ucret: number
  gun: [number, number]
  not?: string
}

export const UCRETSIZ_KARGO_SINIRI = 2599

export const TESLIMAT_SECENEKLERI: TeslimatSecenegi[] = [
  {
    anahtar: 'magaza',
    baslik: 'MAĞAZAYA TESLİMAT',
    ucret: 0,
    gun: [1, 3],
    not: 'Kampanya döneminde her zamanki mağazadan teslim alma seçeneğini kullanamayabilirsin.'
  },
  { anahtar: 'standart', baslik: 'STANDART TESLİMAT', ucret: 89, gun: [3, 4] },
  { anahtar: 'nokta', baslik: 'TESLİMAT NOKTASINA GÖNDERİ', ucret: 80, gun: [3, 4] }
]

export function kargoUcreti(anahtar: TeslimatAnahtari, altToplam: number) {
  const s = TESLIMAT_SECENEKLERI.find(t => t.anahtar === anahtar)
  if (!s) return 0
  if (anahtar === 'standart' && altToplam >= UCRETSIZ_KARGO_SINIRI) return 0
  return s.ucret
}

// "Perşembe 3" gibi: bugünden ekle gün sonrası
function gunYaz(ekle: number) {
  const d = new Date()
  d.setDate(d.getDate() + ekle)
  return `${d.toLocaleDateString('tr-TR', { weekday: 'long' })} ${d.getDate()}`
}

export function teslimMetni(s: TeslimatSecenegi) {
  const [a, b] = s.gun
  if (a === 1) return `Yarın ve ${gunYaz(b)} arasında teslim al`
  return `${gunYaz(a)} - ${gunYaz(b)} arasında teslim al`
}