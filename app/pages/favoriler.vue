<script setup lang="ts">
const favori = useFavoriStore()
const arayuz = useArayuzStore()
const kullanici = useKullaniciStore()

const { data: urunler, pending, error, refresh } = await useUrunler()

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

useSayfaSeo({
  baslik: 'Favorilerim',
  aciklama: 'Favori olarak işaretlediğin ürünler.'
})
</script>

<template>
  <div>
    <CartTabs />

    <div v-if="!favori.hazir || pending" class="yukleniyor">
      <BaseSpinner />
    </div>

    <DurumKutusu
      v-else-if="error"
      hata
      baslik="FAVORİLERİN YÜKLENEMEDİ"
      aciklama="Bir sorun oluştu. Lütfen tekrar dene."
      dugme="TEKRAR DENE"
      @eylem="refresh()"
    />

    <template v-else>
      <section v-if="favoriUrunler.length" class="kart-izgarasi liste odak-grubu">
        <ProductCard v-for="u in favoriUrunler" :key="u.id" :urun="u" @onizle="arayuz.onizlemeAc" />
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
  display: flex;
  justify-content: center;
  padding: 64px 20px;
  color: var(--renk-soluk);
}

.liste {
  --kolon: 6;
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

@media (max-width: 767px) {
  .bos {
    padding-top: var(--bosluk-xl);
  }
}
</style>