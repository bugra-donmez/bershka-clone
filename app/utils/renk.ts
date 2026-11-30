const RENK_KODLARI: Record<string, string> = {
  Siyah: '#111111',
  Gri: '#9a9a9a',
  Haki: '#6b705c',
  Mavi: '#3b6ea8',
  'Açık Mavi': '#9dbfe0',
  Beyaz: '#f2f2f2',
  Pembe: '#e8a0b4',
  Lacivert: '#1f2a44',
  Bordo: '#6d1f2f',
  Ekru: '#e8e0cf',
  Bej: '#cdb89a',
  Sarı: '#e6c84a',
  Kırmızı: '#d62828',
  Kahverengi: '#6b4a35',
  Mor: '#7d5ba6',
  Yeşil: '#2f6b4f'
}

export function renkKodu(renk: string) {
  return RENK_KODLARI[renk] ?? '#cccccc'
}