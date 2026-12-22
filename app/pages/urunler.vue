<script setup lang="ts">
const { data: urunler, pending, error, refresh } = await useUrunler()

const arayuz = useArayuzStore()
const route = useRoute()
const secilenKategori = ref((route.query.kategori as string) || 'hepsi')

watch(
  () => route.query.kategori,
  (k) => {
    secilenKategori.value = (k as string) || 'hepsi'
  }
)
const arama = ref((route.query.ara as string) || '')

watch(
  () => route.query.ara,
  (a) => {
    arama.value = (a as string) || ''
  }
)
const siralama = ref('varsayilan')

// Listedeki kategorileri tekrarsız çıkarır: ['ceket', 'pantolon', ...]
const kategoriler = computed(() => {
  const liste = (urunler.value ?? []).map(u => u.kategori)
  return ['hepsi', ...new Set(liste)]
})

// Arama + kategori + sıralama uygulanmış liste
const gorunenUrunler = computed(() => {
  let liste = [...(urunler.value ?? [])]

  if (secilenKategori.value !== 'hepsi') {
    liste = liste.filter(u => u.kategori === secilenKategori.value)
  }

  if (arama.value.trim()) {
  liste = liste.filter(u => aramaEslesir(u, arama.value))
  }
  if (siralama.value === 'artan') {
    liste.sort((a, b) => a.fiyat - b.fiyat)
  } else if (siralama.value === 'azalan') {
    liste.sort((a, b) => b.fiyat - a.fiyat)
  }

  return liste
})

useSayfaSeo({
  baslik: 'Tüm ürünler',
  aciklama: 'Tüm ürünleri keşfet, kategoriye göre filtrele ve ara.'
})
</script>

<template>
  <div>
    <h1>Ürünler</h1>

    <div class="araclar">
      <BaseInput v-model="arama" variant="arac" placeholder="Ürün ara..." />

      <BaseSelect v-model="siralama" variant="arac">
        <option value="varsayilan">Sıralama</option>
        <option value="artan">Fiyat: Düşükten yükseğe</option>
        <option value="azalan">Fiyat: Yüksekten düşüğe</option>
      </BaseSelect>
    </div>

    <div class="kategoriler">
      <BaseButton
        v-for="kategori in kategoriler"
        :key="kategori"
        variant="etiket"
        :aktif="secilenKategori === kategori"
        @click="secilenKategori = kategori"
      >
        {{ kategori.toUpperCase() }}
      </BaseButton>
    </div>

    <div v-if="pending" class="yukleniyor">
      <BaseSpinner />
    </div>

    <DurumKutusu
      v-else-if="error"
      hata
      baslik="ÜRÜNLER YÜKLENEMEDİ"
      aciklama="Bir sorun oluştu. Lütfen tekrar dene."
      dugme="TEKRAR DENE"
      @eylem="refresh()"
    />

    <p v-else-if="gorunenUrunler.length === 0" class="bos">Aradığın ürün bulunamadı.</p>

    <div v-else class="kart-izgarasi grid odak-grubu">
      <ProductCard v-for="urun in gorunenUrunler" :key="urun.id" :urun="urun" @onizle="arayuz.onizlemeAc" />
    </div>
  </div>
</template>

<style scoped>
h1 {
  font-size: 20px;
  margin: 0 0 24px;
}

.araclar {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}


.kategoriler {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
}




.bos {
  color: #666;
}

.yukleniyor {
  display: flex;
  justify-content: center;
  padding: 64px 0;
}

.grid {
  --izgara-sutun-bosluk: var(--bosluk-m);
  --izgara-satir-bosluk: var(--bosluk-m);
}

@media (max-width: 1023px) {
  .araclar {
    flex-wrap: wrap;
  }

  .araclar :deep(.base-input),
  .araclar :deep(.base-select__alan) {
    min-width: 0;
    max-width: 100%;
    min-height: 44px;
  }

  .kategoriler :deep(.base-button) {
    min-width: 44px;
    min-height: 44px;
  }
}

@media (max-width: 767px) {
  .araclar :deep(.base-input),
  .araclar :deep(.base-select__alan) {
    flex: 1 1 100%;
  }
}
</style>