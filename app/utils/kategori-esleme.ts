// Ürün kategorisi olmayan menü, sekme ve seçki adresleri hangi ürünleri gösterir?
// Değer: bir kategori slug'ı ya da "hepsi". Örnek veride alt kategori bilgisi olmadığı için
// en yakın ürünlü kategori seçilir.
const KATEGORI_ESLEME = new Map<string, string>([
  ['top-ve-body', 'tisort'],
  ['gomlek-bluz', 'tisort'],
  ['kazak-hirka', 'sweatshirt'],
  ['orgu-giyim', 'sweatshirt'],
  ['triko', 'sweatshirt'],
  ['esofman-takimi', 'sweatshirt'],
  ['capris-ve-sort', 'jean'],
  ['etek', 'jean'],
  ['elbise-ve-tulum', 'hepsi'],
  ['total-look', 'hepsi'],
  ['canta-ve-cuzdan', 'aksesuar'],
  ['atkilar-ve-bere', 'aksesuar'],
  ['suni-kurk', 'mont'],
  ['twin-sets', 'ceket'],

  // Seçki ve koleksiyon sayfaları
  ['gece-seckisi', 'hepsi'],
  ['sahne-stili', 'hepsi'],
  ['genc-secki', 'hepsi'],
  ['aktif-giyim', 'hepsi'],
  ['retro-secki', 'hepsi'],
  ['ozel-secki', 'hepsi'],
  ['kombin-firsati', 'hepsi'],
  ['muzik-kosesi', 'hepsi'],
  ['cok-satanlar', 'hepsi'],
  ['hafta-sonu-seckisi', 'hepsi'],
  ['sinirli-seri', 'hepsi'],
  ['editorun-secimi', 'hepsi']
])

// Eşlemede olmayan slug kendisi döner (gerçek kategori ya da bilinmeyen adres)
export function sayfaKategorisi(slug: string) {
  return KATEGORI_ESLEME.get(slug) ?? slug
}
