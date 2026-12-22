<script setup lang="ts">
import type { Urun } from '~/types/urun'
import type { Filtre } from '~/types/filtre'
import { ALT_SEKMELER, sekmeUyar } from '~/utils/alt-sekmeler'
import { cinsiyeteUygun, menuBaslikBul } from '~/utils/menu'
import { sayfaKategorisi } from '~/utils/kategori-esleme'

const props = withDefaults(
  defineProps<{ cinsiyet: 'kadin' | 'erkek'; slug: string; urunler: Urun[]; yukleniyor?: boolean; hata?: boolean }>(),
  { yukleniyor: false, hata: false }
)

const emit = defineEmits<{ tekrar: [] }>()
const arayuz = useArayuzStore()

const panelAcik = ref(false)
const kolon = ref(4)
const altSecili = ref('hepsi')
const sentinel = ref<HTMLElement | null>(null)
const { gorunenSayi, basaDon } = useSonsuzKaydirma(sentinel, 12)

const filtre = reactive<Filtre>({
  sirala: '',
  renkler: [],
  bedenler: [],
  fiyatMin: 0,
  fiyatMax: 0,
  indirimli: false,
  yeni: false
})

const baslik = computed(() => menuBaslikBul(props.cinsiyet, props.slug))
const altSekmeler = computed(() => ALT_SEKMELER[`${props.cinsiyet}/${props.slug}`] ?? [])

// Bu sayfanın kategorisindeki tüm ürünler (filtre uygulanmamış)
const kategoriUrunleri = computed(() => {
  const hepsi = props.urunler.filter(u => cinsiyeteUygun(u, props.cinsiyet))
  if (props.slug === 'yeni') return hepsi.filter(u => u.yeni)
  if (props.slug === 'ozel-fiyatlar') return hepsi.filter(u => u.eskiFiyat)
  const kategori = sayfaKategorisi(props.slug)
  if (kategori === 'hepsi') return hepsi
  return hepsi.filter(u => u.kategori === kategori || !!u.alt?.includes(props.slug))
})

// Seçili sekmenin ürünleri. Sekmeye uyan ürün yoksa sayfanın tüm ürünleri gösterilir.
const sekmeUrunleri = computed(() => {
  const sekme = altSekmeler.value.find(s => s.slug === altSecili.value)
  if (!sekme) return kategoriUrunleri.value
  const uyanlar = kategoriUrunleri.value.filter(u => sekmeUyar(u, sekme))
  return uyanlar.length ? uyanlar : kategoriUrunleri.value
})

const sinirlar = computed(() => {
  const fiyatlar = kategoriUrunleri.value.map(u => u.fiyat)
  if (fiyatlar.length === 0) return { min: 0, max: 0 }
  return { min: Math.floor(Math.min(...fiyatlar)), max: Math.ceil(Math.max(...fiyatlar)) }
})

const tumRenkler = computed(() =>
  [...new Set(kategoriUrunleri.value.map(u => u.renk))].sort((a, b) => a.localeCompare(b, 'tr'))
)

const BEDEN_SIRASI = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL']

const tumBedenler = computed(() => {
  const hepsi = [...new Set(kategoriUrunleri.value.flatMap(u => u.bedenler))]
  const sira = (b: string) => {
    const i = BEDEN_SIRASI.indexOf(b)
    if (i > -1) return i
    const n = Number(b)
    return Number.isNaN(n) ? 1000 : 100 + n
  }
  return hepsi.sort((a, b) => sira(a) - sira(b))
})

function filtreSifirla() {
  filtre.sirala = ''
  filtre.renkler = []
  filtre.bedenler = []
  filtre.fiyatMin = sinirlar.value.min
  filtre.fiyatMax = sinirlar.value.max
  filtre.indirimli = false
  filtre.yeni = false
}

// Küçük ekran araç çubuğu ve filtre paneli. Sıralama filtre sayısına katılmaz.
const istemciHazir = useIstemciHazir()
const filtreSayisi = computed(() => {
  if (!istemciHazir.value) return 0
  const fiyatDaraltildi = filtre.fiyatMin > sinirlar.value.min || filtre.fiyatMax < sinirlar.value.max
  return (
    filtre.renkler.length +
    filtre.bedenler.length +
    Number(fiyatDaraltildi) +
    Number(filtre.indirimli) +
    Number(filtre.yeni)
  )
})

const siralama = computed({
  get: () => filtre.sirala,
  set: (deger: string) => {
    filtre.sirala = deger === 'artan' || deger === 'azalan' ? deger : ''
  }
})

// Başka kategoriye geçilince her şeyi sıfırla
watch(
  () => props.slug,
  () => {
    altSecili.value = 'hepsi'
    filtreSifirla()
  },
  { immediate: true }
)

// haric: o boyutun kendi filtresini saymaz (hangi seçenek hâlâ mümkün diye bakmak için)
function suz(haric: '' | 'renk' | 'beden' = '') {
  let sonuc = [...sekmeUrunleri.value]

  if (haric !== 'renk' && filtre.renkler.length) {
    sonuc = sonuc.filter(u => filtre.renkler.includes(u.renk))
  }
  if (haric !== 'beden' && filtre.bedenler.length) {
    sonuc = sonuc.filter(u => u.bedenler.some(b => filtre.bedenler.includes(b)))
  }
  sonuc = sonuc.filter(u => u.fiyat >= filtre.fiyatMin && u.fiyat <= filtre.fiyatMax)
  if (filtre.indirimli) sonuc = sonuc.filter(u => !!u.eskiFiyat)
  if (filtre.yeni) sonuc = sonuc.filter(u => u.yeni)

  return sonuc
}

const liste = computed(() => {
  const sonuc = suz()
  if (filtre.sirala === 'artan') sonuc.sort((a, b) => a.fiyat - b.fiyat)
  else if (filtre.sirala === 'azalan') sonuc.sort((a, b) => b.fiyat - a.fiyat)
  return sonuc
})

const musaitRenkler = computed(() => new Set(suz('renk').map(u => u.renk)))
const musaitBedenler = computed(() => new Set(suz('beden').flatMap(u => u.bedenler)))

const gorunen = computed(() => liste.value.slice(0, gorunenSayi.value))

// Liste değişince baştan başla
watch(liste, basaDon)

const seritRef = ref<HTMLElement | null>(null)
const tasma = ref(false)
const solVar = ref(false)
const sagVar = ref(false)

function seritGuncelle() {
  const el = seritRef.value
  if (!el) return
  tasma.value = el.scrollWidth > el.clientWidth + 1
  solVar.value = el.scrollLeft > 1
  sagVar.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 1
}

function seritKaydir(yon: number) {
  const el = seritRef.value
  if (el) el.scrollBy({ left: yon * el.clientWidth * 0.6, behavior: 'smooth' })
}

// Başka sayfaya geçilince şerit değişir, okları yeniden hesapla
watch(
  altSekmeler,
  async () => {
    await nextTick()
    seritGuncelle()
  },
  { flush: 'post' }
)

onMounted(() => {
  seritGuncelle()
  window.addEventListener('resize', seritGuncelle)
})

onUnmounted(() => window.removeEventListener('resize', seritGuncelle))
</script>

<template>
  <div class="sayfa">
    <header class="ust">
      <h1 :class="{ kirmizi: slug === 'ozel-fiyatlar' }">{{ baslik }}</h1>

      <div v-if="altSekmeler.length" class="sekme-alan">
  <button
    v-if="tasma"
    type="button"
    class="ok sol"
    :disabled="!solVar"
    aria-label="Geri"
    @click="seritKaydir(-1)"
  >
    <BaseIcon ad="ok-sol-ince" :boyut="14" :kalinlik="2.6" />
  </button>

  <nav ref="seritRef" class="sekmeler" @scroll="seritGuncelle">
    <button type="button" :class="{ aktif: altSecili === 'hepsi' }" @click="altSecili = 'hepsi'">
      HEPSİNİ KEŞFET
    </button>
    <button
      v-for="s in altSekmeler"
      :key="s.slug"
      type="button"
      :class="{ aktif: altSecili === s.slug }"
      @click="altSecili = s.slug"
    >
      {{ s.ad }}
    </button>
  </nav>

  <button
    v-if="tasma"
    type="button"
    class="ok sag"
    :disabled="!sagVar"
    aria-label="İleri"
    @click="seritKaydir(1)"
  >
    <BaseIcon ad="ok-sag-ince" :boyut="14" :kalinlik="2.6" />
  </button>
</div>
    </header>

    <div class="arac">
      <button type="button" class="filtre-dugme" @click="panelAcik = !panelAcik">
        {{ panelAcik ? 'GİZLE' : 'FİLTRELE' }}
      </button>

      <div class="gorunum">
        <span>GÖRÜNÜM</span>
        <button type="button" :disabled="kolon === 4" aria-label="Daha az ürün" @click="kolon = 4">−</button>
        <button type="button" :disabled="kolon === 6" aria-label="Daha fazla ürün" @click="kolon = 6">+</button>
      </div>

      <!-- 1023px ve altı: CSS ile gösterilir -->
      <div class="arac-kucuk">
        <span v-if="!yukleniyor && !hata" class="adet">{{ liste.length }} ÜRÜN</span>

        <BaseSelect v-model="siralama" variant="arac" aria-label="Sıralama">
          <option value="">Sıralama</option>
          <option value="artan">Artan fiyat</option>
          <option value="azalan">Azalan fiyat</option>
        </BaseSelect>

        <BaseButton
          variant="cerceveli"
          class="filtre-ac"
          aria-haspopup="dialog"
          aria-controls="mobil-filtre-paneli"
          :aria-expanded="arayuz.filtrePaneliAcik"
          @click="arayuz.filtrePaneliAc()"
        >
          FİLTRELE
          <BaseBadge v-if="filtreSayisi > 0" variant="sayac">{{ filtreSayisi }}</BaseBadge>
        </BaseButton>
      </div>
    </div>

    <div class="alan">
      <FilterSidebar
        v-if="panelAcik"
        :filtre="filtre"
        :tum-renkler="tumRenkler"
        :tum-bedenler="tumBedenler"
        :sinir-min="sinirlar.min"
        :sinir-max="sinirlar.max"
        :musait-renkler="musaitRenkler"
        :musait-bedenler="musaitBedenler"
        @temizle="filtreSifirla"
      />

      <div class="icerik">
        <div v-if="yukleniyor" class="yukleniyor">
          <BaseSpinner />
        </div>

        <DurumKutusu
          v-else-if="hata"
          hata
          baslik="ÜRÜNLER YÜKLENEMEDİ"
          aciklama="Bir sorun oluştu. Lütfen tekrar dene."
          dugme="TEKRAR DENE"
          @eylem="emit('tekrar')"
        />

        <p v-else-if="liste.length === 0" class="bos">
          {{
            kategoriUrunleri.length === 0
              ? 'Bu kategoride henüz ürün yok.'
              : 'Seçtiğin filtrelere uygun ürün bulunamadı.'
          }}
        </p>

        <div v-else class="kart-izgarasi odak-grubu" :style="{ '--kolon': kolon }">
          <ProductCard v-for="u in gorunen" :key="u.id" :urun="u" @onizle="arayuz.onizlemeAc" />
        </div>

        <div v-if="gorunenSayi < liste.length" ref="sentinel" class="sentinel" />
      </div>
    </div>

    <div class="serit" :class="{ kaydirili: panelAcik }">
      <span>KOMBİN KAZANIR %10'A VARAN İNDİRİM</span>
      <NuxtLink :to="`/${cinsiyet}/hepsi`">Alışverişe başla</NuxtLink>
    </div>

    <MobilFiltrePaneli
      :filtre="filtre"
      :tum-renkler="tumRenkler"
      :tum-bedenler="tumBedenler"
      :sinir-min="sinirlar.min"
      :sinir-max="sinirlar.max"
      :musait-renkler="musaitRenkler"
      :musait-bedenler="musaitBedenler"
      :sonuc-sayisi="liste.length"
      :temizlenebilir="filtreSayisi > 0 || !!filtre.sirala"
      @temizle="filtreSifirla"
    />
  </div>
</template>

<style scoped>
.ust {
  padding-top: 56px;
  text-align: center;
}

h1 {
  margin: 0;
  font-size: 30px;
  font-weight: 700;
  letter-spacing: 0.3px;
}

.sekme-alan {
  position: relative;
  max-width: 1240px;
  margin: 22px auto 0;
  padding: 0 36px;
}

.sekmeler {
  display: flex;
  gap: 6px 20px;
  width: fit-content;
  max-width: 100%;
  margin: 0 auto;
  overflow-x: auto;
  scrollbar-width: none;
}

.sekmeler::-webkit-scrollbar {
  display: none;
}

.sekmeler button {
  flex: 0 0 auto;
  padding: 0;
  border: none;
  background: none;
  font-size: 13px;
  letter-spacing: 0.3px;
  white-space: nowrap;
  color: #777;
  cursor: pointer;
}

.ok {
  position: absolute;
  top: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 100%;
  padding: 0;
  border: none;
  background: none;
  color: #000;
  cursor: pointer;
}

.ok.sol {
  left: 0;
}

.ok.sag {
  right: 0;
}

.ok:disabled {
  color: #bbb;
  cursor: default;
}

.sekmeler button:hover {
  color: #000;
}

.sekmeler button.aktif {
  color: #000;
  font-weight: 700;
}

.arac {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 40px 36px 14px;
}

.filtre-dugme {
  padding: 0;
  border: none;
  background: none;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.3px;
  cursor: pointer;
}

.gorunum {
  display: flex;
  align-items: center;
  gap: 18px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.3px;
}

.gorunum button {
  padding: 0;
  border: none;
  background: none;
  font-size: 22px;
  line-height: 1;
  color: #000;
  cursor: pointer;
}

.gorunum button:disabled {
  color: #bbb;
  cursor: default;
}

.alan {
  display: flex;
  align-items: flex-start;
}

.icerik {
  flex: 1;
  min-width: 0;
}

.bos {
  padding: 64px 32px;
  text-align: center;
  color: var(--renk-yazi-soluk);
}

.yukleniyor {
  display: flex;
  justify-content: center;
  padding: 64px 32px;
}

.sentinel {
  height: 1px;
}

.serit {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 40;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  height: 34px;
  background: #e9ff00;
  font-size: 13px;
  font-weight: 700;
}

.serit.kaydirili {
  left: 270px;
}

.serit a {
  font-weight: 400;
  color: #000;
  text-decoration: underline;
}

h1.kirmizi {
  color: #d62828;
}

.arac-kucuk {
  display: none;
}

@media (max-width: 1023px) {
  .ust {
    padding-top: var(--bosluk-l);
  }

  h1 {
    padding: 0 var(--bosluk-12);
    font-size: 22px;
    overflow-wrap: anywhere;
  }

  .sekme-alan {
    margin-top: var(--bosluk-s);
    padding: 0 44px;
  }

  .sekmeler button {
    min-width: 44px;
    min-height: 44px;
  }

  .ok {
    width: 44px;
  }

  .arac {
    padding: var(--bosluk-m) var(--bosluk-12) var(--bosluk-12);
  }

  /* Masaüstü filtre düğmesi, görünüm seçici ve kenar çubuğu yerine küçük araç satırı */
  .filtre-dugme,
  .gorunum,
  .alan > .panel {
    display: none;
  }

  .arac-kucuk {
    display: flex;
    flex: 1;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
    gap: var(--bosluk-s);
  }

  .adet {
    margin-right: auto;
    font-size: var(--yazi-kucuk);
    letter-spacing: var(--harf-araligi-ince);
  }

  .arac-kucuk :deep(.base-select__alan) {
    min-height: 44px;
    font-size: var(--yazi-orta);
  }

  .arac-kucuk .filtre-ac {
    min-height: 44px;
    padding: 0 var(--bosluk-m);
  }

  /* Sabit şerit son kartları örtmesin; metin sığmazsa sarar */
  .sayfa {
    padding-bottom: 56px;
  }

  .serit,
  .serit.kaydirili {
    left: 0;
    flex-wrap: wrap;
    column-gap: var(--bosluk-10);
    row-gap: 0;
    height: auto;
    min-height: 44px;
    padding: 0 var(--bosluk-s);
    font-size: var(--yazi-kucuk);
    text-align: center;
  }

  .serit a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
  }
}
</style>