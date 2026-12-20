import type { SayfaSeoSecenekleri } from '~/types/seo'

// Sayfa başlığı, açıklaması ve Open Graph etiketlerini tek yerden ayarlar.
// ogImage bilerek yoktur: telifli görsel kullanılmaz.
export function useSayfaSeo({ baslik, aciklama, gizli = false }: SayfaSeoSecenekleri) {
  useSeoMeta({
    title: baslik,
    description: aciklama,
    ogTitle: baslik,
    ogDescription: aciklama,
    ogType: 'website',
    ogSiteName: 'Bershka Klonu',
    robots: gizli ? 'noindex' : undefined
  })
}
