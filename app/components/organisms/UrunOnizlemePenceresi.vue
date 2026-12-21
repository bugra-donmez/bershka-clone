<script setup lang="ts">
import type { ApiUrun } from '~/types/katalog'

// Hızlı ürün önizleme penceresi (modal). Ürün kartındaki göz düğmesiyle açılır; açık ürünün
// id'si arayuz store'unda durur. Erişilebilirlik: role="dialog", aria-modal, aria-labelledby,
// Esc, arka plana tıklama, odak yönetimi `useDialogOdak` ile.
const arayuz = useArayuzStore()
const katalog = useKatalogStore()
const route = useRoute()
const panelliEkle = useSepeteEkle()

const acik = computed(() => arayuz.onizlemeUrunId !== null)
const kutu = ref<HTMLElement | null>(null)
const baslikId = useId()

const apiUrun = ref<ApiUrun | null>(null)
const yukleniyor = ref(false)
const hata = ref('')
const secilenBeden = ref('')
const uyari = ref('')

// Güncel stokla birleştirilmiş ürün (stok dokümanı yoksa başlangıç stoğu)
const urun = computed(() => (apiUrun.value ? katalog.guncelStok(apiUrun.value) : null))
const tukendi = computed(() => !!urun.value && tukendiMi(urun.value))

function kapat() {
  arayuz.onizlemeKapat()
}

async function yukle(id: number) {
  secilenBeden.value = ''
  uyari.value = ''
  hata.value = ''
  apiUrun.value = katalog.idyeGoreBul(id) ?? null
  if (apiUrun.value) return

  yukleniyor.value = true
  try {
    const getirilen = await katalog.birGetir(id)
    // Bu arada başka ürün açıldıysa ya da pencere kapandıysa sonucu yok say
    if (arayuz.onizlemeUrunId === id) apiUrun.value = getirilen
  } catch (e: unknown) {
    if (arayuz.onizlemeUrunId === id) {
      hata.value = e instanceof Error ? e.message : 'Ürün yüklenemedi.'
    }
  } finally {
    yukleniyor.value = false
  }
}

watch(
  () => arayuz.onizlemeUrunId,
  (id) => {
    if (id === null) return
    yukle(id)
    // Güncel stok yalnızca tarayıcıda okunur (daha önce okunduysa tekrar istemez)
    katalog.stoklariGetir()
  },
  { immediate: false }
)

watch(() => route.fullPath, kapat)

function bedenSec(b: string) {
  secilenBeden.value = b
  uyari.value = ''
}

function sepeteEkle() {
  if (!urun.value || tukendi.value) return
  if (!secilenBeden.value) {
    uyari.value = 'Lütfen bir beden seç.'
    return
  }
  const ekle = urun.value
  const beden = secilenBeden.value
  kapat()
  panelliEkle(ekle, beden)
}

const { tusBasildi } = useDialogOdak(kutu, () => acik.value)
useEscKapat(kapat, () => acik.value)
</script>

<template>
  <Transition name="modal">
    <BaseOverlay v-if="acik" konum="orta" koyuluk="15" @click.self="kapat">
      <div
        ref="kutu"
        class="kutu"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="baslikId"
        @keydown="tusBasildi"
      >
        <BaseButton variant="ikon" class="kapat" aria-label="Kapat" @click="kapat">
          <BaseIcon ad="kapat" :boyut="18" :kalinlik="2.2" />
        </BaseButton>

        <div v-if="yukleniyor" class="ortala">
          <BaseSpinner />
        </div>

        <DurumKutusu
          v-else-if="hata || !urun"
          baslik="ÜRÜN BULUNAMADI"
          :aciklama="hata || 'Bu ürün şu an gösterilemiyor.'"
          hata
        />

        <div v-else class="icerik">
          <BaseImage :src="urun.gorsel" :alt="urun.ad" zemin class="gorsel" />

          <div class="bilgi">
            <h2 :id="baslikId">{{ urun.ad.toLocaleUpperCase('tr') }}</h2>

            <ProductPrice :fiyat="urun.fiyat" :eski-fiyat="urun.eskiFiyat" :tukendi="tukendi" />

            <p v-if="tukendi" class="tukendi">TÜKENDİ</p>
            <template v-else>
              <p class="baslik-beden">BEDEN</p>
              <SizeSelector
                :secenekler="urun.bedenler"
                :secili="secilenBeden"
                :tukenler="urun.tukenBedenler"
                @sec="bedenSec"
                @tuken-tikla="() => {}"
              />
              <p v-if="uyari" class="uyari" role="alert">{{ uyari }}</p>

              <BaseButton variant="devam" class="ekle" @click="sepeteEkle">SEPETE EKLE</BaseButton>
            </template>

            <NuxtLink :to="`/urun/${urun.id}`" class="detay" @click="kapat">ÜRÜN SAYFASINA GİT</NuxtLink>
          </div>
        </div>
      </div>
    </BaseOverlay>
  </Transition>
</template>

<style scoped>
.kutu {
  position: relative;
  width: min(760px, calc(100% - 32px));
  max-height: calc(100vh - 32px);
  overflow-y: auto;
  background: var(--renk-zemin);
}

.kapat {
  position: absolute;
  top: var(--bosluk-m);
  right: var(--bosluk-m);
  z-index: 1;
}

.ortala {
  display: flex;
  justify-content: center;
  padding: 96px 0;
}

.icerik {
  display: grid;
  grid-template-columns: 1fr 1fr;
}

.gorsel {
  width: 100%;
  height: 100%;
  min-height: 360px;
  object-fit: cover;
}

.bilgi {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 48px var(--bosluk-l) var(--bosluk-l);
}

h2 {
  margin: 0 0 var(--bosluk-s);
  font-size: var(--yazi-normal);
  font-weight: 700;
  line-height: 1.3;
}

.baslik-beden {
  margin: var(--bosluk-l) 0 0;
  font-size: var(--yazi-kucuk);
  font-weight: 700;
  letter-spacing: 0.3px;
}

.tukendi {
  margin: var(--bosluk-l) 0 0;
  font-size: var(--yazi-kucuk);
  font-weight: 700;
  color: var(--renk-soluk);
}

.uyari {
  margin: 0 0 var(--bosluk-s);
  font-size: var(--yazi-kucuk);
  color: var(--renk-hata);
}

.ekle {
  width: 100%;
}

.detay {
  margin-top: var(--bosluk-m);
  font-size: var(--yazi-kucuk);
  font-weight: 700;
  letter-spacing: 0.3px;
  color: var(--renk-ana);
  text-decoration: underline;
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

@media (max-width: 767px) {
  .icerik {
    grid-template-columns: 1fr;
  }

  .gorsel {
    height: auto;
    min-height: 0;
    aspect-ratio: 4 / 5;
  }

  .bilgi {
    padding-top: var(--bosluk-m);
  }
}
</style>
