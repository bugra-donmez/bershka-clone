import type { MaybeRefOrGetter } from 'vue'

// useSayfaSeo seçenekleri. Başlık ve açıklama düz metin, ref ya da getter olabilir.
export interface SayfaSeoSecenekleri {
  baslik: MaybeRefOrGetter<string>
  aciklama?: MaybeRefOrGetter<string>
  // true ise sayfa arama motorlarından gizlenir (noindex)
  gizli?: boolean
}
