export interface Filtre {
  sirala: '' | 'artan' | 'azalan'
  renkler: string[]
  bedenler: string[]
  fiyatMin: number
  fiyatMax: number
  indirimli: boolean
  yeni: boolean
}