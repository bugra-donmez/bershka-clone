<script setup lang="ts">
import type { YorumGorunumu, KullaniciYorumu } from '~/types/yorum'

definePageMeta({ layout: 'account', middleware: 'giris-gerekli' })

const kullanici = useKullaniciStore()
const yorumStore = useYorumStore()

// Ürün adları (bağlantı metni) için katalog; API yoksa "Ürün N" yazılır
const { data: urunler } = await useUrunler()
const urunAdlari = computed(() => new Map((urunler.value ?? []).map(u => [u.id, u.ad])))

const duzenlenen = ref<number | null>(null)
const silinecek = ref<number | null>(null)
const silHata = ref('')

watch(
  () => kullanici.kullanici,
  (k) => {
    if (k) yorumStore.benimYorumlarimiGetir()
  },
  { immediate: true }
)

function gorunum(y: KullaniciYorumu): YorumGorunumu {
  return { anahtar: `${y.uid}_${y.urunId}`, puan: y.puan, baslik: y.baslik, metin: y.metin, yazar: y.yazar, tarih: y.tarih, kendi: false }
}

function urunAdi(urunId: number) {
  return urunAdlari.value.get(urunId) ?? `Ürün ${urunId}`
}

async function sil(urunId: number) {
  silHata.value = ''
  try {
    await yorumStore.sil(urunId)
    silinecek.value = null
  } catch (e: unknown) {
    silHata.value = hataMesaji(e)
  }
}

useSayfaSeo({
  baslik: 'Yorumlarım',
  aciklama: 'Ürünlere yazdığın yorumlar.',
  gizli: true
})
</script>

<template>
  <div>
    <h2>YORUMLARIM</h2>

    <div v-if="yorumStore.benimYukleniyor && !yorumStore.benimHazir" class="soluk">
      <BaseSpinner />
    </div>

    <DurumKutusu
      v-else-if="yorumStore.benimHata"
      hata
      baslik="YORUMLARIN YÜKLENEMEDİ"
      :aciklama="yorumStore.benimHata"
      dugme="TEKRAR DENE"
      @eylem="yorumStore.benimYorumlarimiGetir()"
    />

    <div v-else-if="yorumStore.benimYorumlarim.length === 0" class="bos">
      <h3>HENÜZ YORUM YAZMADIN</h3>
      <p>Bir ürünün sayfasından o ürün için yorum yazabilirsin.</p>
    </div>

    <div v-else class="liste">
      <template v-for="y in yorumStore.benimYorumlarim" :key="`${y.uid}_${y.urunId}`">
        <YorumFormu
          v-if="duzenlenen === y.urunId"
          :urun-id="y.urunId"
          :mevcut="y"
          @kaydedildi="duzenlenen = null"
          @vazgec="duzenlenen = null"
        />

        <YorumKarti v-else :yorum="gorunum(y)">
          <template #ust>
            <NuxtLink :to="`/urun/${y.urunId}`" class="urun-baglanti">{{ urunAdi(y.urunId).toLocaleUpperCase('tr') }}</NuxtLink>
          </template>
          <template #islemler>
            <template v-if="silinecek === y.urunId">
              <span class="onay">Yorumunu silmek istediğine emin misin?</span>
              <BaseButton variant="metin" @click="sil(y.urunId)">EVET, SİL</BaseButton>
              <BaseButton variant="metin" @click="silinecek = null">VAZGEÇ</BaseButton>
              <BaseError v-if="silHata" boyut="12">{{ silHata }}</BaseError>
            </template>
            <template v-else>
              <BaseButton variant="metin" @click="duzenlenen = y.urunId">DÜZENLE</BaseButton>
              <BaseButton variant="metin" @click="silinecek = y.urunId; silHata = ''">SİL</BaseButton>
            </template>
          </template>
        </YorumKarti>
      </template>
    </div>
  </div>
</template>

<style scoped>
h2 {
  margin: 8px 0 0;
  font-size: var(--yazi-16);
  font-weight: 700;
}

.soluk {
  display: flex;
  justify-content: center;
  margin-top: 40px;
  color: var(--renk-soluk);
}

.bos {
  max-width: 280px;
  margin: 70px auto 0;
  text-align: center;
}

.bos h3 {
  margin: 0 0 var(--bosluk-s);
  font-size: var(--yazi-16);
  font-weight: 700;
}

.bos p {
  margin: 0;
  font-size: var(--yazi-kucuk);
  line-height: 1.5;
}

.liste {
  margin-top: var(--bosluk-l);
}

.urun-baglanti {
  font-size: var(--yazi-11);
  font-weight: 700;
  letter-spacing: var(--harf-araligi-ince);
  color: var(--renk-ana);
  text-decoration: underline;
}

.onay {
  font-size: var(--yazi-kucuk);
}

@media (max-width: 1023px) {
  .urun-baglanti {
    display: inline-flex;
    align-items: center;
    min-width: 0;
    min-height: 44px;
    overflow-wrap: anywhere;
  }

  .liste .base-button {
    min-height: 44px;
  }
}
</style>
