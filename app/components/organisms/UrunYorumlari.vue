<script setup lang="ts">
import type { Yorum } from '~/types/katalog'
import type { YorumGorunumu, YorumSiralamasi } from '~/types/yorum'

// Ürün sayfasının yorum bölümü. API (seed) yorumlarını prop olarak alır; kullanıcıların Firestore
// yorumlarını yalnızca tarayıcıda, mount sonrası yükler (SSR çıktısı ile hidrasyon farkı olmaz).
const props = defineProps<{
  urunId: number
  seed: Yorum[] | null
  pending: boolean
  hata: string
  sayfa: number
}>()

const emit = defineEmits<{ sayfaDegisti: [sayfa: number], tekrar: [] }>()

const SAYFA_BOYUTU = 5

const kullanici = useKullaniciStore()
const yorumStore = useYorumStore()
const istemciHazir = useIstemciHazir()

const siralama = ref<YorumSiralamasi>('en-yeni')
const formAcik = ref(false)
const silOnay = ref(false)
const silHata = ref('')

function yukle() {
  if (import.meta.client) yorumStore.urunYorumlariniGetir(props.urunId)
}

watch(istemciHazir, (hazir) => { if (hazir) yukle() }, { immediate: true })
watch(() => props.urunId, () => {
  formAcik.value = false
  silOnay.value = false
  if (istemciHazir.value) yukle()
})
// Çıkış yapılınca açık form ve eski kullanıcının yorumları kalmasın
watch(() => kullanici.kullanici, (k) => {
  if (!k) {
    formAcik.value = false
    silOnay.value = false
  }
})

function sirala(liste: YorumGorunumu[]) {
  return [...liste].sort((a, b) =>
    (siralama.value === 'puan' ? b.puan - a.puan : 0) || b.tarih.localeCompare(a.tarih)
  )
}

// Kullanıcıların (Firestore) yorumları: kendi yorumun en başta
const kullaniciYorumlari = computed<YorumGorunumu[]>(() => {
  if (yorumStore.urunId !== props.urunId) return []
  const uid = kullanici.kullanici?.uid
  const liste = yorumStore.urunYorumlari.map(y => ({
    anahtar: `fb-${y.uid}`,
    puan: y.puan,
    baslik: y.baslik,
    metin: y.metin,
    yazar: y.yazar,
    tarih: y.tarih,
    kendi: y.uid === uid
  }))
  return [...sirala(liste.filter(y => y.kendi)), ...sirala(liste.filter(y => !y.kendi))]
})

const apiYorumlari = computed<YorumGorunumu[]>(() =>
  sirala((props.seed ?? []).map(y => ({
    anahtar: `api-${y.id}`,
    puan: y.puan,
    baslik: y.baslik,
    metin: y.metin,
    yazar: y.yazar,
    tarih: y.tarih,
    kendi: false
  })))
)

// Kullanıcı yorumları ilk sayfanın başında, ardından API yorumları
const tumu = computed(() => [...kullaniciYorumlari.value, ...apiYorumlari.value])
const toplamSayfa = computed(() => Math.max(1, Math.ceil(tumu.value.length / SAYFA_BOYUTU)))
const aktifSayfa = computed(() => Math.min(Math.max(1, props.sayfa), toplamSayfa.value))
const sayfaListesi = computed(() => {
  const bas = (aktifSayfa.value - 1) * SAYFA_BOYUTU
  return tumu.value.slice(bas, bas + SAYFA_BOYUTU)
})

const ortalama = computed(() =>
  tumu.value.length ? tumu.value.reduce((t, y) => t + y.puan, 0) / tumu.value.length : 0
)

const benim = computed(() => yorumStore.benimYorumum(props.urunId))
const girisHazir = computed(() => istemciHazir.value && kullanici.hazir)

watch(siralama, () => {
  if (props.sayfa > 1) emit('sayfaDegisti', 1)
})

function duzenle() {
  silOnay.value = false
  formAcik.value = true
}

function kaydedildi() {
  formAcik.value = false
  if (props.sayfa > 1) emit('sayfaDegisti', 1)
}

async function sil() {
  silHata.value = ''
  try {
    await yorumStore.sil(props.urunId)
    silOnay.value = false
  } catch (e: unknown) {
    silHata.value = hataMesaji(e)
  }
}
</script>

<template>
  <section id="yorumlar" class="yorumlar" aria-labelledby="yorumlar-baslik">
    <h2 id="yorumlar-baslik">YORUMLAR</h2>

    <div v-if="pending" class="yukleniyor">
      <BaseSpinner />
    </div>

    <DurumKutusu
      v-else-if="hata"
      hata
      baslik="YORUMLAR YÜKLENEMEDİ"
      :aciklama="hata"
      dugme="TEKRAR DENE"
      @eylem="emit('tekrar')"
    />

    <template v-else>
      <div v-if="tumu.length" class="ozet">
        <BaseRating :puan="ortalama" boyut="buyuk" />
        <p>
          <b>{{ ortalama.toLocaleString('tr-TR', { maximumFractionDigits: 1 }) }}</b> / 5
          · {{ tumu.length }} yorum
        </p>
      </div>

      <!-- Yorum yazma: giriş durumu yalnızca tarayıcıda bilinir -->
      <div v-if="girisHazir" class="yazma">
        <NuxtLink v-if="!kullanici.kullanici" to="/giris" class="giris-baglantisi">YORUM YAZMAK İÇİN GİRİŞ YAP</NuxtLink>
        <YorumFormu
          v-else-if="formAcik"
          :urun-id="urunId"
          :mevcut="benim"
          @kaydedildi="kaydedildi"
          @vazgec="formAcik = false"
        />
        <BaseButton v-else-if="!benim" variant="cerceveli" @click="formAcik = true">YORUM YAZ</BaseButton>
      </div>

      <div v-if="yorumStore.urunHata" class="firestore-hata" role="alert">
        <BaseError boyut="12">{{ yorumStore.urunHata }}</BaseError>
        <BaseButton variant="metin" @click="yukle()">TEKRAR DENE</BaseButton>
      </div>

      <div v-if="tumu.length" class="siralama">
        <span>SIRALA</span>
        <BaseSelect v-model="siralama" variant="arac" aria-label="Yorumları sırala">
          <option value="en-yeni">En yeni</option>
          <option value="puan">En yüksek puan</option>
        </BaseSelect>
      </div>

      <DurumKutusu
        v-if="tumu.length === 0"
        baslik="HENÜZ YORUM YOK"
        aciklama="Bu ürün için ilk yorumu sen yazabilirsin."
      />

      <div v-else class="liste">
        <YorumKarti v-for="y in sayfaListesi" :key="y.anahtar" :yorum="y">
          <template v-if="y.kendi" #islemler>
            <template v-if="silOnay">
              <span class="onay">Yorumunu silmek istediğine emin misin?</span>
              <BaseButton variant="metin" @click="sil">EVET, SİL</BaseButton>
              <BaseButton variant="metin" @click="silOnay = false">VAZGEÇ</BaseButton>
            </template>
            <template v-else>
              <BaseButton variant="metin" @click="duzenle">DÜZENLE</BaseButton>
              <BaseButton variant="metin" @click="silOnay = true">SİL</BaseButton>
            </template>
            <BaseError v-if="silHata" boyut="12">{{ silHata }}</BaseError>
          </template>
        </YorumKarti>

        <SayfalamaKontrol
          class="sayfalama"
          :sayfa="aktifSayfa"
          :toplam-sayfa="toplamSayfa"
          @degistir="emit('sayfaDegisti', $event)"
        />
      </div>
    </template>
  </section>
</template>

<style scoped>
.yorumlar {
  max-width: 880px;
  margin: 0 auto;
  padding: 64px var(--bosluk-m);
}

h2 {
  margin: 0 0 var(--bosluk-l);
  font-size: var(--yazi-buyuk);
  font-weight: 700;
  text-align: center;
}

.yukleniyor {
  display: flex;
  justify-content: center;
  padding: var(--bosluk-xl) 0;
}

.ozet {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--bosluk-12);
  margin-bottom: var(--bosluk-l);
}

.ozet p {
  margin: 0;
  font-size: var(--yazi-orta);
}

.yazma {
  display: flex;
  justify-content: center;
  margin-bottom: var(--bosluk-l);
}

.yazma:has(form) {
  justify-content: flex-start;
}

.giris-baglantisi {
  font-size: var(--yazi-kucuk);
  font-weight: 700;
  letter-spacing: var(--harf-araligi-ince);
  color: var(--renk-ana);
  text-decoration: underline;
}

.firestore-hata {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--bosluk-m);
  margin-bottom: var(--bosluk-m);
}

.firestore-hata p {
  margin: 0;
}

.siralama {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--bosluk-s);
  font-size: var(--yazi-kucuk);
  font-weight: 700;
  letter-spacing: var(--harf-araligi-ince);
}

.liste {
  border-top: 1px solid var(--renk-kenar);
  margin-top: var(--bosluk-12);
}

.onay {
  font-size: var(--yazi-kucuk);
}

.sayfalama {
  margin-top: var(--bosluk-l);
}

@media (max-width: 1023px) {
  .yorumlar {
    padding-top: var(--bosluk-xl);
    padding-bottom: var(--bosluk-xl);
  }

  .giris-baglantisi {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
  }

  .yazma .base-button,
  .firestore-hata .base-button,
  .liste :deep(.islemler .base-button) {
    min-height: 44px;
  }

  .siralama :deep(select) {
    min-height: 44px;
  }
}
</style>
