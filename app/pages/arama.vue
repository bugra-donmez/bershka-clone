<script setup lang="ts">
import type { ApiUrun } from '~/types/katalog'
import type { SayfaliYanit } from '~/types/api'

const route = useRoute()
const katalog = useKatalogStore()

// Arama metni ve sayfa numarası URL'de durur (?q=...&sayfa=2); geri tuşu çalışır.
const q = computed(() => (typeof route.query.q === 'string' ? route.query.q.trim() : ''))
const sayfa = computed(() => {
  const n = Number(route.query.sayfa)
  return Number.isInteger(n) && n >= 1 ? n : 1
})

const { data, pending, error, refresh } = await useAsyncData<SayfaliYanit<ApiUrun> | null>(
  'arama',
  () => (q.value ? katalog.aramaYap(q.value, sayfa.value) : Promise.resolve(null)),
  { watch: [q, sayfa] }
)

// Sonuç varken aralık dışı sayfa istenirse son sayfaya yönlendirilir (geçmişe kayıt eklemeden)
function sonSayfayaYonlendir() {
  const d = data.value
  if (!d || d.toplam === 0 || sayfa.value <= d.toplamSayfa) return
  const son = d.toplamSayfa > 1 ? d.toplamSayfa : undefined
  return navigateTo({ path: '/arama', query: { q: q.value, sayfa: son } }, { replace: true })
}
watch(data, () => { sonSayfayaYonlendir() })
await sonSayfayaYonlendir()

// Güncel stok yalnızca tarayıcıda, mount sonrası gelir (useUrunler ile aynı davranış)
onMounted(() => { katalog.stoklariGetir() })
const urunler = computed(() => (data.value?.veri ?? []).map(u => katalog.guncelStok(u)))

const yazilan = ref(q.value)
watch(q, (yeni) => { yazilan.value = yeni })

function ara() {
  const t = yazilan.value.trim()
  navigateTo(t ? { path: '/arama', query: { q: t } } : '/arama')
}

function sayfaDegistir(yeni: number) {
  navigateTo({ path: '/arama', query: { q: q.value, sayfa: yeni > 1 ? yeni : undefined } })
  if (import.meta.client) window.scrollTo({ top: 0 })
}

useSayfaSeo({
  baslik: () => (q.value ? `"${q.value}" araması` : 'Arama'),
  aciklama: 'Ürün adı, kategori, renk ya da marka ile arama sonuçları.',
  gizli: true
})
</script>

<template>
  <div class="arama-sayfasi">
    <h1>{{ q ? `"${q.toLocaleUpperCase('tr')}" İÇİN SONUÇLAR` : 'ARAMA' }}</h1>

    <form class="arama-formu" role="search" @submit.prevent="ara">
      <BaseInput v-model="yazilan" variant="arac" placeholder="Ürün, kategori, renk ya da marka ara..." aria-label="Arama" />
      <BaseButton type="submit" variant="cerceveli">ARA</BaseButton>
    </form>

    <DurumKutusu v-if="!q" baslik="NE ARAMAK İSTERSİN?" aciklama="Bir ürün adı, kategori, renk ya da marka yaz." />

    <div v-else-if="pending" class="yukleniyor">
      <BaseSpinner />
    </div>

    <DurumKutusu
      v-else-if="error"
      hata
      baslik="ARAMA YAPILAMADI"
      :aciklama="error.statusMessage || 'Bir sorun oluştu. Lütfen tekrar dene.'"
      dugme="TEKRAR DENE"
      @eylem="refresh()"
    />

    <DurumKutusu
      v-else-if="!data || data.veri.length === 0"
      baslik="SONUÇ BULUNAMADI"
      :aciklama="`&quot;${q}&quot; için eşleşen ürün yok. Başka bir kelime dene.`"
    />

    <template v-else>
      <p class="adet">{{ data.toplam }} SONUÇ</p>
      <UrunIzgarasi
        :urunler="urunler"
        :sayfa="data.sayfa"
        :toplam-sayfa="data.toplamSayfa"
        @sayfa-degisti="sayfaDegistir"
      />
    </template>
  </div>
</template>

<style scoped>
h1 {
  margin: 0 0 var(--bosluk-m);
  font-size: var(--yazi-buyuk);
  font-weight: 700;
}

.arama-formu {
  display: flex;
  gap: var(--bosluk-12);
  margin-bottom: var(--bosluk-l);
}

.adet {
  margin: 0 0 var(--bosluk-12);
  font-size: var(--yazi-kucuk);
  letter-spacing: var(--harf-araligi-ince);
  color: var(--renk-yazi-soluk);
}

.yukleniyor {
  display: flex;
  justify-content: center;
  padding: 64px 0;
}

@media (max-width: 1023px) {
  .arama-formu :deep(.base-input) {
    min-width: 0;
    min-height: 44px;
  }

  .arama-formu :deep(.base-button) {
    min-height: 44px;
  }
}

@media (max-width: 767px) {
  h1 {
    overflow-wrap: anywhere;
  }
}
</style>
