export interface HeroSlayt {
  anahtar: string
  baslik: string
  /** Başlığın üstündeki küçük kutu */
  etiket?: string
  hedef: string
  /** Tek görselli slayt */
  gorsel?: string
  /** Görsel ızgarası slaytı (masaüstünde 7x2) */
  hucreler?: string[]
}
