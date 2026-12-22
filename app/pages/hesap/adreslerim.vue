<script setup lang="ts">
import type { KayitliAdres } from '~/types/adres'

definePageMeta({ layout: 'account', middleware: 'giris-gerekli' })

const kullanici = useKullaniciStore()
const adresStore = useAdresStore()

const pencereAcik = ref(false)
const duzenlenen = ref<KayitliAdres>(bosAdres())
const duzenleme = ref(false)
const kaydediliyor = ref(false)
const formHata = ref('')
const silHata = ref('')
const silmede = ref(false)

watch(
  () => kullanici.kullanici,
  (k) => {
    if (k && !adresStore.yuklendi) adresStore.yukle()
  },
  { immediate: true }
)

function yeniAc() {
  duzenlenen.value = bosAdres(kullanici.kullanici?.email ?? '')
  duzenleme.value = false
  formHata.value = ''
  pencereAcik.value = true
}

function duzenleAc(a: KayitliAdres) {
  duzenlenen.value = { ...a }
  duzenleme.value = true
  formHata.value = ''
  pencereAcik.value = true
}

async function kaydet(adres: KayitliAdres) {
  formHata.value = ''
  kaydediliyor.value = true
  try {
    await adresStore.kaydet(adres)
    pencereAcik.value = false
  } catch (e: unknown) {
    formHata.value = 'Adres kaydedilemedi: ' + hataMesaji(e)
  } finally {
    kaydediliyor.value = false
  }
}

async function sil(id: string) {
  silHata.value = ''
  silmede.value = true
  try {
    await adresStore.sil(id)
  } catch (e: unknown) {
    silHata.value = 'Adres silinemedi: ' + hataMesaji(e)
  } finally {
    silmede.value = false
  }
}

useSayfaSeo({
  baslik: 'Adreslerim',
  aciklama: 'Kayıtlı teslimat adreslerin.',
  gizli: true
})
</script>

<template>
  <div>
    <div class="ust">
      <h2>ADRESLERİM</h2>
      <BaseButton v-if="adresStore.yuklendi && !adresStore.hata" variant="cerceveli" @click="yeniAc">
        YENİ ADRES EKLE
      </BaseButton>
    </div>

    <div v-if="!adresStore.yuklendi && !adresStore.hata" class="soluk">
      <BaseSpinner />
    </div>

    <DurumKutusu
      v-else-if="adresStore.hata"
      hata
      baslik="ADRESLERİN YÜKLENEMEDİ"
      :aciklama="adresStore.hata"
      dugme="TEKRAR DENE"
      @eylem="adresStore.yukle()"
    />

    <AdresListesi
      v-else
      class="liste"
      :liste="adresStore.liste"
      :sil-hata="silHata"
      :islemde="silmede"
      @ekle="yeniAc"
      @duzenle="duzenleAc"
      @sil="sil"
    />

    <AdresPenceresi
      :acik="pencereAcik"
      :adres="duzenlenen"
      :duzenleme="duzenleme"
      :kaydediliyor="kaydediliyor"
      :hata="formHata"
      @kapat="pencereAcik = false"
      @kaydet="kaydet"
    />
  </div>
</template>

<style scoped>
.ust {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--bosluk-m);
  margin-top: 8px;
}

h2 {
  margin: 0;
  font-size: var(--yazi-16);
  font-weight: 700;
}

.soluk {
  display: flex;
  justify-content: center;
  margin-top: 40px;
  color: var(--renk-soluk);
}

.liste {
  margin-top: var(--bosluk-l);
}

@media (max-width: 1023px) {
  .ust .base-button {
    min-height: 44px;
  }
}
</style>
