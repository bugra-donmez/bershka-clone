<script setup lang="ts">
import type { Urun } from '~/types/urun'

const favori = useFavoriStore()
const arayuz = useArayuzStore()
const kullanici = useKullaniciStore()

const { data: urunler } = await useFetch<Urun[]>('/api/urunler')

const favoriUrunler = computed(() => (urunler.value ?? []).filter(u => favori.favoriMi(u.id)))

const oneriler = computed(() =>
  oneriSec(urunler.value ?? [], favoriUrunler.value[0] ?? null, favoriUrunler.value.map(u => u.model))
)

// Bir favori listeden tek başına çıkınca "Ürün silindi / GERİ AL" çubuğunu göster.
// Giriş ya da çıkışta liste toptan değiştiği için o durumları atlıyoruz.
let sonUid = kullanici.kullanici?.uid

watch(
  () => favoriUrunler.value.map(u => u.id),
  (yeni, eski) => {
    const uid = kullanici.kullanici?.uid
    if (uid !== sonUid) {
      sonUid = uid
      return
    }

    if (!eski) return

    const silinen = eski.filter(id => !yeni.includes(id))
    if (silinen.length !== 1 || yeni.length !== eski.length - 1) return

    const urun = (urunler.value ?? []).find(u => u.id === silinen[0])
    if (urun) arayuz.silindiGoster({ tur: 'favori', gorsel: urun.gorsel, urunId: urun.id })
  }
)

useSeoMeta({
  title: 'Favorilerim',
  description: 'Favori olarak işaretlediğin ürünler.'
})
</script>

<template>
  <div>
    <CartTabs />

    <p v-if="!favori.hazir" class="yukleniyor">Yükleniyor...</p>

    <template v-else>
      <section v-if="favoriUrunler.length" class="liste">
        <ProductCard v-for="u in favoriUrunler" :key="u.id" :urun="u" />
      </section>

      <section v-else class="bos">
        <h1>HENÜZ FAVORİN YOK</h1>
        <p>Bu seçkiden ilham al ve istek listeni oluşturmaya başla</p>
      </section>

      <RecommendStrip
        :baslik="favoriUrunler.length ? 'BEĞENEBİLECEĞİN DİĞER ÜRÜNLER' : 'BUNLARI BEĞENEBİLİRSİN'"
        :urunler="oneriler"
      />
    </template>
  </div>
</template>

<style scoped>
.yukleniyor {
  padding: 64px 20px;
  font-size: 13px;
  color: #777;
}

.liste {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  padding-top: 0;
}

.bos {
  padding: 96px 20px 24px;
  text-align: center;
}

.bos h1 {
  margin: 0 0 12px;
  font-size: 18px;
  font-weight: 700;
}

.bos p {
  max-width: 300px;
  margin: 0 auto;
  font-size: 13px;
  line-height: 1.5;
}
</style>