<script setup lang="ts">
import type { ApiUrun, Marka, UrunSiralama } from '~/types/katalog'
import type { SayfaliYanit } from '~/types/api'

interface MarkaSayfasi {
  marka: Marka
  urunler: SayfaliYanit<ApiUrun>
}

const SIRALAMALAR: Array<{ deger: UrunSiralama; ad: string }> = [
  { deger: 'yeni', ad: 'En yeni' },
  { deger: 'fiyat-artan', ad: 'Fiyat: Düşükten yükseğe' },
  { deger: 'fiyat-azalan', ad: 'Fiyat: Yüksekten düşüğe' },
  { deger: 'ad', ad: 'Ada göre (A-Z)' }
]

const route = useRoute()
const katalog = useKatalogStore()

// Slug, sayfa ve sıralama URL'de durur (?sayfa=2&siralama=ad); geri tuşu çalışır.
const slug = computed(() => String(route.params.slug))
const sayfa = computed(() => {
  const n = Number(route.query.sayfa)
  return Number.isInteger(n) && n >= 1 ? n : 1
})
const siralama = computed<UrunSiralama>(() => {
  const s = SIRALAMALAR.find(o => o.deger === route.query.siralama)
  return s ? s.deger : 'yeni'
})

const { data, pending, error, refresh } = await useAsyncData<MarkaSayfasi>(
  'marka',
  async () => {
    const [marka, urunler] = await Promise.all([
      katalog.markaGetir(slug.value),
      katalog.markaUrunleri(slug.value, sayfa.value, siralama.value)
    ])
    return { marka, urunler }
  },
  { watch: [slug, sayfa, siralama] }
)

// Bulunamayan marka: 404 sayfası
watch(
  error,
  (e) => {
    if (e?.statusCode === 404) showError({ statusCode: 404, statusMessage: 'Marka bulunamadı' })
  },
  { immediate: true }
)

onMounted(() => { katalog.stoklariGetir() })
const urunler = computed(() => (data.value?.urunler.veri ?? []).map(u => katalog.guncelStok(u)))

// Sıralama değişince 1. sayfaya dönülür
const secilenSiralama = computed({
  get: () => siralama.value,
  set: (deger: string) => {
    navigateTo({ path: route.path, query: { siralama: deger !== 'yeni' ? deger : undefined } })
  }
})

function sayfaDegistir(yeni: number) {
  navigateTo({ path: route.path, query: { siralama: siralama.value !== 'yeni' ? siralama.value : undefined, sayfa: yeni > 1 ? yeni : undefined } })
  if (import.meta.client) window.scrollTo({ top: 0 })
}

useSayfaSeo({
  baslik: () => data.value?.marka.ad ?? 'Marka',
  aciklama: () => data.value?.marka.aciklama ?? 'Markanın ürünleri.'
})
</script>

<template>
  <div>
    <div v-if="pending && !data" class="yukleniyor">
      <BaseSpinner />
    </div>

    <DurumKutusu
      v-else-if="error"
      hata
      baslik="MARKA YÜKLENEMEDİ"
      :aciklama="error.statusMessage || 'Bir sorun oluştu. Lütfen tekrar dene.'"
      dugme="TEKRAR DENE"
      @eylem="refresh()"
    />

    <template v-else-if="data">
      <header class="ust">
        <NuxtLink to="/markalar" class="geri">‹ TÜM MARKALAR</NuxtLink>
        <h1>{{ data.marka.ad.toLocaleUpperCase('tr') }}</h1>
        <p>{{ data.marka.aciklama }}</p>
      </header>

      <div class="arac">
        <span class="adet">{{ data.urunler.toplam }} ÜRÜN</span>
        <BaseSelect v-model="secilenSiralama" variant="arac" aria-label="Sıralama">
          <option v-for="s in SIRALAMALAR" :key="s.deger" :value="s.deger">{{ s.ad }}</option>
        </BaseSelect>
      </div>

      <div v-if="pending" class="yukleniyor">
        <BaseSpinner />
      </div>

      <DurumKutusu
        v-else-if="data.urunler.veri.length === 0"
        baslik="ÜRÜN BULUNAMADI"
        aciklama="Bu markada gösterilecek ürün yok."
      />

      <UrunIzgarasi
        v-else
        :urunler="urunler"
        :sayfa="data.urunler.sayfa"
        :toplam-sayfa="data.urunler.toplamSayfa"
        @sayfa-degisti="sayfaDegistir"
      />
    </template>
  </div>
</template>

<style scoped>
.ust {
  margin-bottom: var(--bosluk-l);
}

.geri {
  font-size: var(--yazi-kucuk);
  letter-spacing: var(--harf-araligi-ince);
  color: var(--renk-yazi-soluk);
  text-decoration: none;
}

h1 {
  margin: var(--bosluk-s) 0 var(--bosluk-6);
  font-size: var(--yazi-buyuk);
  font-weight: 700;
}

p {
  margin: 0;
  font-size: var(--yazi-orta);
  color: var(--renk-yazi-soluk);
}

.arac {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--bosluk-m);
}

.adet {
  font-size: var(--yazi-kucuk);
  letter-spacing: var(--harf-araligi-ince);
}

.yukleniyor {
  display: flex;
  justify-content: center;
  padding: 64px 0;
}

@media (max-width: 1023px) {
  .geri {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
  }

  .arac {
    flex-wrap: wrap;
    gap: var(--bosluk-s);
  }

  .arac :deep(.base-select__alan) {
    max-width: 100%;
    min-height: 44px;
  }
}
</style>
