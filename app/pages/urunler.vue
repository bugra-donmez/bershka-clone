<script setup lang="ts">
import type { Urun } from '~/types/urun'

const { data: urunler } = await useFetch<Urun[]>('/api/urunler')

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

useSeoMeta({
  title: 'Tüm ürünler',
  description: 'Tüm ürünleri keşfet, kategoriye göre filtrele ve ara.'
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

    <p v-if="gorunenUrunler.length === 0" class="bos">Aradığın ürün bulunamadı.</p>

    <div v-else class="grid">
      <ProductCard v-for="urun in gorunenUrunler" :key="urun.id" :urun="urun" />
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

.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}
</style>