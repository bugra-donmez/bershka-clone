<script setup lang="ts">
import type { ApiUrun } from '~/types/katalog'
import { olcuYaz } from '~/utils/olcu'

const route = useRoute()
const arayuz = useArayuzStore()

const katalog = useKatalogStore()
const { data: apiUrun, pending, error, refresh } = await useAsyncData<ApiUrun>(
  () => `urun-${route.params.id}`,
  () => katalog.birGetir(String(route.params.id)),
  { watch: [() => route.params.id] }
)
// Sayfa güncel stokla (Firestore `stoklar`) çizilir; doküman yoksa API'nin başlangıç stoğu geçerlidir
const urun = computed(() => apiUrun.value ? katalog.guncelStok(apiUrun.value) : apiUrun.value)
// Güncel stok yalnızca tarayıcıda, mount sonrası okunur (SSR çıktısı başlangıç stoğuyla aynı kalır)
onMounted(() => { katalog.stoklariGetir() })
const { data: tumUrunler } = await useUrunler()

// ---------- Yorumlar ----------
// API (seed) yorumları SSR ile gelir; sayfa numarası URL'de durur (?yorumSayfa=2). Kullanıcıların Firestore
// yorumlarını UrunYorumlari bileşeni yalnızca tarayıcıda yükler.
const yorumSayfa = computed(() => {
  const n = Number(route.query.yorumSayfa)
  return Number.isInteger(n) && n >= 1 ? n : 1
})
const { data: seedYorumlar, pending: yorumPending, error: yorumHata, refresh: yorumYenile } = await useAsyncData(
  () => `yorumlar-${route.params.id}`,
  () => katalog.yorumlariGetir(String(route.params.id)),
  { watch: [() => route.params.id] }
)

function yorumSayfaDegistir(yeni: number) {
  navigateTo({ path: route.path, query: { ...route.query, yorumSayfa: yeni > 1 ? yeni : undefined } })
  if (import.meta.client) nextTick(() => document.getElementById('yorumlar')?.scrollIntoView({ behavior: 'smooth' }))
}

// Ürün yoksa (sunucu 404 döndü ya da boş yanıt) error.vue'ya düş. Ağ/sunucu hatasında sayfada "Tekrar dene" çıkar.
function bulunamadiKontrol() {
  if (pending.value || urun.value) return
  if (!error.value || error.value.statusCode === 404) {
    showError({ statusCode: 404, statusMessage: 'Ürün bulunamadı' })
  }
}

bulunamadiKontrol()
watch(error, bulunamadiKontrol)

const favori = useFavoriStore()
const istemciHazir = useIstemciHazir()
const panelliEkle = useSepeteEkle()

const secilenBeden = ref('')
const secilenBoy = ref('')
const hata = ref('')
const rehberAcik = ref(false)
const magazaAcik = ref(false)
const bilgiPaneli = ref<'' | 'bilesim' | 'gonderi' | 'boy'>('')
const birim = ref<'cm' | 'in'>('cm')
const balon = ref<{ tur: 'beden' | 'boy'; deger: string } | null>(null)
const haberVerildi = ref(false)
const gelinceHaber = ref(false)
const oneriBolum = ref<HTMLElement | null>(null)

// Tüm bedenler tükendiyse SEPETE EKLE yerine GELİNCE HABER VER çıkar (hiçbir yere kaydedilmez)
const tukendi = computed(() => !!urun.value && tukendiMi(urun.value))
watch(() => urun.value?.id, () => { gelinceHaber.value = false })

// ---------- Kayıttaki alanlara göre görünen bölümler ----------
const olcuVar = computed(() => !!urun.value?.olculer && Object.keys(urun.value.olculer).length > 0)

const bilesimVar = computed(
  () => !!(urun.value?.bilesim?.length || urun.value?.bakim?.length || urun.value?.uretimYeri)
)

const bilgiler = computed(() => [
  ...(bilesimVar.value ? [{ anahtar: 'bilesim' as const, baslik: 'BİLEŞİM, BAKIM VE MENŞE' }] : []),
  { anahtar: 'magaza' as const, baslik: 'MAĞAZADA MEVCUDİYET' },
  { anahtar: 'gonderi' as const, baslik: 'GÖNDERİ VE İADELER' }
])

const PANEL_BASLIKLARI = {
  bilesim: 'BİLEŞİM, BAKIM VE MENŞE',
  gonderi: 'GÖNDERİ VE İADELER',
  boy: 'BOYLAR HAKKINDA YARDIM'
}

const bilgiBasligi = computed(() => (bilgiPaneli.value ? PANEL_BASLIKLARI[bilgiPaneli.value] : ''))

// Ölçü satırlarının adları kayıttaki tablodan gelir
const olcuSatirAdlari = computed(() => {
  const tablo = urun.value?.olculer
  if (!tablo) return []
  return Object.keys(Object.values(tablo)[0] ?? {})
})

const olcuSatirlari = computed(() =>
  olcuSatirAdlari.value.map(ad => ({
    ad,
    cm: urun.value?.olculer?.[secilenBeden.value]?.[ad] ?? null
  }))
)

function bilgiAc(anahtar: 'bilesim' | 'magaza' | 'gonderi') {
  if (anahtar === 'magaza') magazaAcik.value = true
  else bilgiPaneli.value = anahtar
}

function bedenSec(b: string) {
  balon.value = null
  secilenBeden.value = b
  hata.value = ''
}

function boySec(b: string) {
  balon.value = null
  secilenBoy.value = b
}

function tukenTikla(tur: 'beden' | 'boy', deger: string) {
  const ayni = balon.value?.tur === tur && balon.value.deger === deger
  balon.value = ayni ? null : { tur, deger }
  haberVerildi.value = false
}

function balonAcik(tur: 'beden' | 'boy', deger: string) {
  return balon.value?.tur === tur && balon.value.deger === deger
}

function benzerleriGor() {
  balon.value = null
  oneriBolum.value?.scrollIntoView({ behavior: 'smooth' })
}

function sepeteEkle() {
  if (!urun.value || tukendi.value) return

  if (!secilenBeden.value) {
    hata.value = 'Lütfen bir beden seç.'
    return
  }

  hata.value = ''
  rehberAcik.value = false
  panelliEkle(urun.value, secilenBeden.value)
}

// ---------- Galeri ----------
const galeri = ref<HTMLElement | null>(null)
const oynuyor = ref(true)
const tamEkran = ref(false)
const tamIndex = ref(0)
let zamanlayici: ReturnType<typeof setInterval> | undefined

function ilerle() {
  const el = galeri.value
  const slayt = el?.firstElementChild as HTMLElement | null
  if (!el || !slayt) return

  const sonda = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2
  if (sonda) el.scrollTo({ left: 0, behavior: 'smooth' })
  else el.scrollBy({ left: slayt.clientWidth, behavior: 'smooth' })
}

function zamanlayiciKur() {
  clearInterval(zamanlayici)
  if (oynuyor.value) zamanlayici = setInterval(ilerle, 3000)
}

watch(oynuyor, zamanlayiciKur)

function tamAc() {
  const el = galeri.value
  const slayt = el?.firstElementChild as HTMLElement | null
  tamIndex.value = el && slayt ? Math.round(el.scrollLeft / slayt.clientWidth) : 0
  tamEkran.value = true
}

function tamGit(yon: number) {
  const n = urun.value?.gorseller.length ?? 1
  tamIndex.value = (tamIndex.value + yon + n) % n
}

function tusBasildi(e: KeyboardEvent) {
  if (!tamEkran.value) return
  if (e.key === 'Escape') tamEkran.value = false
  if (e.key === 'ArrowLeft') tamGit(-1)
  if (e.key === 'ArrowRight') tamGit(1)
}

function belgeTikla() {
  balon.value = null
}

onMounted(() => {
  zamanlayiciKur()
  window.addEventListener('keydown', tusBasildi)
  document.addEventListener('click', belgeTikla)
})

onUnmounted(() => {
  clearInterval(zamanlayici)
  window.removeEventListener('keydown', tusBasildi)
  document.removeEventListener('click', belgeTikla)
})

// ---------- Beğenebileceğin diğer ürünler: en fazla 3 satır ----------
const oneriler = computed(() => {
  const u = urun.value
  if (!u) return []

  const gorulen = new Set<string>([u.model])

  return (tumUrunler.value ?? [])
    .filter(x => x.cinsiyet === u.cinsiyet || x.cinsiyet === 'unisex' || u.cinsiyet === 'unisex')
    .sort((a, b) => Number(b.kategori === u.kategori) - Number(a.kategori === u.kategori))
    .filter((x) => {
      if (gorulen.has(x.model)) return false
      gorulen.add(x.model)
      return true
    })
    .slice(0, 12)
})

// Başka renge geçilince her şeyi başa al
watch(
  () => route.params.id,
  () => {
    secilenBeden.value = ''
    secilenBoy.value = ''
    hata.value = ''
    balon.value = null
    galeri.value?.scrollTo({ left: 0 })
    window.scrollTo({ top: 0 })
  }
)

useSayfaSeo({
  baslik: () => urun.value?.ad ?? 'Ürün',
  aciklama: () => urun.value ? `${urun.value.ad} ürününü incele, beden seç ve sepete ekle.` : 'Ürün detayı.'
})
</script>

<template>
  <div v-if="urun" class="sayfa">
    <!-- Galeri ve yüzen bilgi kutusu -->
    <section class="galeri-alan">
      <div ref="galeri" class="galeri">
        <template v-if="urun.gorseller.length">
          <div v-for="(g, i) in urun.gorseller" :key="i" class="slayt">
            <BaseImage :src="g" :alt="`${urun.ad} ${i + 1}`" blok />
          </div>
        </template>
        <div v-else class="slayt gorsel-yok" />
      </div>

      <div v-if="urun.gorseller.length" class="kontrol">
        <button type="button" aria-label="Tam ekran" @click="tamAc">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
            <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
          </svg>
        </button>
        <button
          v-if="urun.gorseller.length > 1"
          type="button"
          :class="{ sigar: urun.gorseller.length <= 2 }"
          :aria-label="oynuyor ? 'Durdur' : 'Oynat'"
          @click="oynuyor = !oynuyor"
        >
          <svg v-if="oynuyor" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <rect x="6" y="4" width="4" height="16" />
            <rect x="14" y="4" width="4" height="16" />
          </svg>
          <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M7 4l13 8-13 8z" />
          </svg>
        </button>
      </div>

      <div class="bilgi">
        <div class="ust-satir">
          <BaseBadge v-if="urun.yeni">NEW</BaseBadge>
          <BaseBadge v-else-if="urun.etiket">{{ urun.etiket }}</BaseBadge>
          <span v-else />

          <FavoriteButton class="yer-imi" :aktif="istemciHazir && favori.favoriMi(urun.id)" @click="favori.degistir(urun.id)" />
        </div>

        <div class="ad-satir">
          <h1>{{ urun.ad.toLocaleUpperCase('tr') }}</h1>
          <ProductPrice class="fiyat-kolon" :fiyat="urun.fiyat" :eski-fiyat="urun.eskiFiyat" boyut="normal" />
        </div>

        <div v-if="urun.kardesler.length > 1" class="renkler">
          <NuxtLink
            v-for="k in urun.kardesler"
            :key="k.id"
            :to="`/urun/${k.id}`"
            class="renk-kutu"
            :class="{ aktif: k.id === urun.id }"
            :aria-label="k.renk"
          >
            <BaseImage :src="k.gorsel" :alt="k.renk" blok />
          </NuxtLink>
        </div>

        <p class="renk-adi">
          <b>{{ urun.renk.toLocaleUpperCase('tr') }}</b>
          <span>REF.. {{ urun.referans }}</span>
        </p>

        <hr />

        <div class="beden-baslik">
          <b>BEDENLER</b>
          <button v-if="olcuVar" type="button" @click="rehberAcik = true">ÖLÇÜLERİ GÖR</button>
        </div>

        <SizeSelector
          :secenekler="urun.bedenler"
          :secili="secilenBeden"
          :tukenler="urun.tukenBedenler"
          @sec="bedenSec"
          @tuken-tikla="b => tukenTikla('beden', b)"
        >
          <template #balon="{ deger }">
            <StockBalloon
              v-if="balonAcik('beden', deger)"
              :haber-verildi="haberVerildi"
              @haber="haberVerildi = true"
              @benzer="benzerleriGor"
            />
          </template>
        </SizeSelector>

        <template v-if="urun.boylar?.length">
          <div class="beden-baslik">
            <b>BOYLAR</b>
            <button type="button" @click="bilgiPaneli = 'boy'">BOYLAR HAKKINDA YARDIM</button>
          </div>

          <SizeSelector
            :secenekler="urun.boylar"
            :secili="secilenBoy"
            :tukenler="urun.tukenBoylar"
            @sec="boySec"
            @tuken-tikla="b => tukenTikla('boy', b)"
          >
            <template #balon="{ deger }">
              <StockBalloon
                v-if="balonAcik('boy', deger)"
                :haber-verildi="haberVerildi"
                @haber="haberVerildi = true"
                @benzer="benzerleriGor"
              />
            </template>
          </SizeSelector>

          <p v-if="urun.modelBoyu" class="model-boyu">Modelin boyu: {{ urun.modelBoyu }}</p>
        </template>

        <BaseError v-if="hata" boyut="12" class="hata">{{ hata }}</BaseError>

        <button
          v-if="tukendi"
          type="button"
          class="ekle haber"
          :disabled="gelinceHaber"
          @click="gelinceHaber = true"
        >
          {{ gelinceHaber ? 'Haber vereceğiz ✓' : 'GELİNCE HABER VER' }}
        </button>
        <button v-else type="button" class="ekle" @click="sepeteEkle">SEPETE EKLE</button>

        <ul class="teslimat">
          <li>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M4 10l2-6h12l2 6M4 10v10h16V10M4 10h16M10 20v-6h4v6" />
            </svg>
            Mağazadan teslim alma ÜCRETSİZ
          </li>
          <li>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M2 6h12v10H2zM14 9h5l3 3v4h-8" />
              <circle cx="7" cy="18" r="2" />
              <circle cx="18" cy="18" r="2" />
            </svg>
            2.599 TL ve üstü alışverişlerde adrese kargo ÜCRETSİZ
          </li>
        </ul>
      </div>
    </section>

    <!-- Ürün fotoğrafı ve bilgi satırları -->
    <section class="detay-alt">
      <div class="sol">
        <BaseImage v-if="urun.gorsel" :src="urun.gorsel" :alt="urun.ad" blok />
      </div>

      <div class="sag">
        <button v-for="b in bilgiler" :key="b.anahtar" type="button" class="satir" @click="bilgiAc(b.anahtar)">
          <span>{{ b.baslik }}</span>
          <BaseIcon ad="ok-sag" :boyut="22" />
        </button>
      </div>
    </section>

    <!-- Beğenebileceğin diğer ürünler -->
    <section v-if="oneriler.length" ref="oneriBolum" class="oneri">
      <h2>BEĞENEBİLECEĞİN DİĞER ÜRÜNLER</h2>

      <div class="grid">
        <ProductCard v-for="u in oneriler" :key="u.id" :urun="u" @onizle="arayuz.onizlemeAc" />
      </div>
    </section>

    <!-- Yorumlar -->
    <UrunYorumlari
      :urun-id="urun.id"
      :seed="seedYorumlar ?? null"
      :pending="yorumPending"
      :hata="yorumHata ? (yorumHata.statusMessage || 'Yorumlar yüklenemedi.') : ''"
      :sayfa="yorumSayfa"
      @sayfa-degisti="yorumSayfaDegistir"
      @tekrar="yorumYenile()"
    />

    <!-- Tam ekran galeri -->
    <div v-if="tamEkran" class="tam" @click.self="tamEkran = false">
      <button type="button" class="tam-kapat" aria-label="Kapat" @click="tamEkran = false">
        <BaseIcon ad="kapat" :boyut="24" :kalinlik="2.2" />
      </button>
      <button v-if="urun.gorseller.length > 1" type="button" class="tam-ok sol" aria-label="Önceki" @click="tamGit(-1)">‹</button>
      <img :src="urun.gorseller[tamIndex]" :alt="urun.ad" />
      <button v-if="urun.gorseller.length > 1" type="button" class="tam-ok sag" aria-label="Sonraki" @click="tamGit(1)">›</button>
    </div>

    <!-- BEDEN KILAVUZU -->
    <SidePanel :acik="rehberAcik" baslik="BEDEN KILAVUZU" @kapat="rehberAcik = false">
      <h3>BEDEN SEÇ</h3>
      <div class="rehber-bedenler">
        <button
          v-for="b in urun.bedenler"
          :key="b"
          type="button"
          class="beden"
          :class="{ secili: secilenBeden === b, tukendi: urun.tukenBedenler.includes(b) }"
          :disabled="urun.tukenBedenler.includes(b)"
          @click="bedenSec(b)"
        >
          {{ b }}
        </button>
      </div>

      <div class="olcu-baslik">
        <h3>ÖLÇÜLER</h3>
        <div class="birim">
          <button type="button" :class="{ aktif: birim === 'cm' }" @click="birim = 'cm'">CM</button>
          <button type="button" :class="{ aktif: birim === 'in' }" @click="birim = 'in'">İN</button>
        </div>
      </div>

      <h4>VÜCUT</h4>
      <ul class="olcu-liste">
        <li v-for="o in olcuSatirlari" :key="o.ad">
          <span>{{ o.ad }}</span>
          <span>{{ olcuYaz(o.cm, birim) }}</span>
        </li>
      </ul>

      <BaseError v-if="hata" boyut="12" class="hata">{{ hata }}</BaseError>
      <button v-if="!tukendi" type="button" class="ekle" @click="sepeteEkle">SEPETE EKLE</button>

      <h3 class="nasil">ÖLÇÜLERİNİ NASIL ALABİLİRSİN?</h3>
      <img class="nasil-gorsel" src="/gorseller/urun/olcu-alma.jpg" alt="Ölçü alma" />
    </SidePanel>

    <!-- BİLEŞİM / GÖNDERİ VE İADELER / BOYLAR HAKKINDA YARDIM -->
    <SidePanel :acik="!!bilgiPaneli" :baslik="bilgiBasligi" @kapat="bilgiPaneli = ''">
      <!-- Bileşim, bakım ve menşe: tamamen kayıttan gelir -->
      <div v-if="bilgiPaneli === 'bilesim'" class="metin">
        <template v-if="urun.bilesim?.length">
          <h3 class="b1">BİLEŞİM</h3>
          <div v-for="b in urun.bilesim" :key="b.bolum" class="bolum">
            <h4 class="b2">{{ b.bolum }}</h4>
            <p>{{ b.icerik }}</p>
          </div>
        </template>

        <template v-if="urun.bakim?.length">
          <h3 class="b1 arali">BAKIM</h3>
          <p>
            Giysilerini sadece gerektiğinde yıka ve bakım etiketindeki talimatlara uy. Böylece ürünler daha uzun ömürlü olur,
            su ve enerji tüketimi azalır.
          </p>

          <ul class="bakim">
            <li v-for="b in urun.bakim" :key="b.ikon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#444" stroke-width="1.5" aria-hidden="true">
                <template v-if="b.ikon === 'yika'">
                  <path d="M4 7h16l-2 12H6z" />
                  <text x="12" y="16" text-anchor="middle" font-size="6" fill="#444" stroke="none">40</text>
                </template>
                <template v-else-if="b.ikon === 'agartma'">
                  <path d="M12 4l9 16H3z" />
                  <path d="M7 8l10 10M17 8L7 18" />
                </template>
                <template v-else-if="b.ikon === 'utu'">
                  <path d="M3 17h18l-3-8H9a6 6 0 00-6 8z" />
                </template>
                <template v-else-if="b.ikon === 'kurutma'">
                  <rect x="4" y="4" width="16" height="16" />
                  <circle cx="12" cy="12" r="5" />
                </template>
                <template v-else>
                  <circle cx="12" cy="12" r="9" />
                  <text x="12" y="16" text-anchor="middle" font-size="10" fill="#444" stroke="none">P</text>
                </template>
              </svg>
              <span>{{ b.metin }}</span>
            </li>
          </ul>
        </template>

        <template v-if="urun.uretimYeri">
          <h3 class="b1 arali">KÖKENİ</h3>
          <p>
            Tedarikçilerimizle birlikte üretim sürecini takip edilebilir kılmak ve çalışanların haklarını korumak için çalışıyoruz.
          </p>
          <p>Üretim yeri: {{ urun.uretimYeri }}</p>
        </template>
      </div>

      <!-- Gönderi ve iadeler: tüm ürünler için aynı, bu yüzden sayfada duruyor -->
      <div v-else-if="bilgiPaneli === 'gonderi'" class="metin">
        <h3 class="b1">Teslimat:</h3>

        <div class="secenek">
          <div class="satir-iki"><b>Mağazadan</b><b class="yesil">ÜCRETSİZ</b></div>
          <p>Seçtiğin mağazada 2-3 iş günü içinde teslim.</p>
        </div>
        <div class="secenek">
          <div class="satir-iki"><b>Standart</b><b>89 TL</b></div>
          <p>2-4 iş günü içinde adresine teslim.</p>
        </div>
        <div class="secenek">
          <div class="satir-iki"><b>Teslimat Noktası</b><b>80 TL</b></div>
          <p>2-4 iş günü içinde seçtiğin teslimat noktasında.</p>
        </div>
        <div class="secenek">
          <div class="satir-iki"><b>Aynı Gün İstanbul</b><b>169 TL</b></div>
          <p>13:00'e kadar verilen siparişler aynı gün teslim edilir. Pazar ve resmi tatillerde teslimat yapılmaz.</p>
        </div>
        <div class="secenek">
          <div class="satir-iki"><b>Ertesi Gün</b><b>129 TL</b></div>
          <p>Hafta içi 16:00'ya kadar verilen siparişler ertesi gün teslim edilir. Seçili şehirlerde geçerlidir.</p>
        </div>

        <p class="vurgu">
          Mağazaya teslim, siparişini almanın en kolay yolu. 1.000'den fazla mağazadan birini seçebilirsin, ürün gelince
          e-posta ve SMS ile haber veririz.
        </p>

        <h3 class="b1 arali">İade:</h3>
        <p class="vurgu">Gönderim tarihinden sonraki 30 gün içinde iade edebilirsin.</p>

        <div class="secenek">
          <div class="satir-iki"><b>Mağazaya iade</b><b class="yesil">ÜCRETSİZDİR</b></div>
          <p>Ürünü herhangi bir BERSHKA mağazasına götürebilirsin.</p>
        </div>
        <div class="secenek">
          <div class="satir-iki"><b>Teslimat noktasında iade</b></div>
          <p>Hesabım bölümünden "Teslimat Noktasına İade" seçeneğini seçmen gerekir.</p>
        </div>

        <p class="vurgu">İade edilemeyen ürünler:</p>
        <ul class="liste">
          <li>İç giyim ürünleri</li>
          <li>Küpeler</li>
          <li>Saç ürünleri</li>
          <li>Şapkalar</li>
        </ul>
        <BaseLink class="alt-link">İade ve değişim koşulları</BaseLink>
      </div>

      <!-- Boylar hakkında yardım -->
      <div v-else-if="bilgiPaneli === 'boy'" class="metin">
        <p class="vurgu">Ürünün bacak uzunluğuna göre boy seçenekleri var.</p>
        <p><b>KISA:</b> Daha kısa boylu olanlar için kısaltılmış kesim.</p>
        <p><b>NORMAL:</b> Standart boy.</p>
        <p><b>UZUN:</b> Daha uzun boylu olanlar için uzatılmış kesim.</p>
        <p class="soluk">Bu açıklama projede örnek metindir.</p>
      </div>
    </SidePanel>

    <StockModal :acik="magazaAcik" :bedenler="urun.bedenler" @kapat="magazaAcik = false" />
  </div>

  <div v-else-if="pending" class="yukleniyor">
    <BaseSpinner />
  </div>

  <DurumKutusu
    v-else
    hata
    baslik="ÜRÜN YÜKLENEMEDİ"
    aciklama="Bir sorun oluştu. Lütfen tekrar dene."
    dugme="TEKRAR DENE"
    @eylem="refresh()"
  />
</template>

<style scoped>
.galeri-alan {
  position: relative;
  height: calc(100vh - var(--header-yukseklik));
  min-height: 560px;
  overflow: hidden;
  background: #f4f4f6;
}

.galeri {
  display: flex;
  height: 100%;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}

.galeri::-webkit-scrollbar {
  display: none;
}

.slayt {
  flex: 0 0 33.3334%;
  height: 100%;
  scroll-snap-align: start;
}

/* 3'ten az görsel varsa ortalanır; kaydırma gerektiğinde auto boşluk sıfır olur */
.slayt:first-child {
  margin-left: auto;
}

.slayt:last-child {
  margin-right: auto;
}

.slayt img {
  width: 100%;
  height: 100%;
}

.slayt.gorsel-yok {
  flex: 0 0 100%;
  background: #e8e8ea;
}

.kontrol {
  position: absolute;
  left: 50%;
  bottom: 46px;
  z-index: 2;
  display: flex;
  gap: 8px;
  transform: translateX(-50%);
}

.kontrol button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  padding: 0;
  border: none;
  background: rgba(255, 255, 255, 0.85);
  color: #000;
  cursor: pointer;
}

.bilgi {
  position: absolute;
  right: 46px;
  bottom: 24px;
  z-index: 2;
  width: min(466px, calc(100% - 32px));
  padding: 24px;
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(18px);
}

.ust-satir {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 22px;
}

.yer-imi {
  padding: 0;
  border: none;
  background: none;
  color: #000;
  cursor: pointer;
}

.ad-satir {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-top: 14px;
}

h1 {
  margin: 0;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.3;
}

.fiyat-kolon {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
  flex: 0 0 auto;
}

.renkler {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 18px;
}

.renk-kutu {
  display: block;
  width: 34px;
  height: 34px;
  padding: 2px;
  border: 1px solid #ccc;
}

.renk-kutu.aktif {
  border-color: #000;
}

.renk-kutu img {
  width: 100%;
  height: 100%;
}

.renk-adi {
  display: flex;
  gap: 10px;
  margin: 18px 0 20px;
  font-size: 10px;
}

.renk-adi span {
  color: #444;
}

hr {
  margin: 0 0 18px;
  border: none;
  border-top: 1px solid #fff;
}

.beden-baslik {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
}

.beden-baslik button {
  padding: 0;
  border: none;
  background: none;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.rehber-bedenler {
  display: flex;
  flex-wrap: wrap;
  gap: 2px 6px;
  margin: 10px 0 16px;
}

.beden {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border: 1px solid transparent;
  background: none;
  font-size: 13px;
  font-weight: 700;
  color: #000;
  cursor: pointer;
}

.beden.secili {
  border-color: #000;
}

.beden.tukendi {
  color: #aaa;
}

.model-boyu {
  margin: -4px 0 14px;
  font-size: 12px;
}

.hata {
  margin: 0 0 12px;
}

.ekle {
  width: 100%;
  height: 40px;
  border: none;
  background: #000;
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.3px;
  cursor: pointer;
}

.ekle.haber {
  border: 1px solid #000;
  background: #fff;
  color: #000;
}

.ekle.haber:disabled {
  cursor: default;
}

.teslimat {
  margin: 18px 0 0;
  padding: 0;
  list-style: none;
  font-size: 11px;
}

.teslimat li {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
}

.detay-alt {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: calc(100vh - var(--header-yukseklik));
}

.sol {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f4f4f6;
}

.sol img {
  width: 55%;
  max-width: 420px;
  aspect-ratio: 2 / 3;
}

.sag {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0 12%;
}

.satir {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 0;
  border: none;
  border-bottom: 1px solid var(--renk-kenar);
  background: none;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.3px;
  text-align: left;
  color: #000;
  cursor: pointer;
}

.oneri h2 {
  margin: 64px 0 32px;
  font-size: 18px;
  font-weight: 700;
  text-align: center;
}

.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}

.yukleniyor {
  display: flex;
  justify-content: center;
  padding: 64px 24px;
}

.tam {
  position: fixed;
  inset: 0;
  z-index: 300;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.92);
}

.tam img {
  max-width: 80vw;
  max-height: 92vh;
  object-fit: contain;
}

.tam-kapat {
  position: absolute;
  top: 20px;
  right: 24px;
  padding: 0;
  border: none;
  background: none;
  color: #fff;
  cursor: pointer;
}

.tam-ok {
  position: absolute;
  top: 50%;
  padding: 0 24px;
  border: none;
  background: none;
  font-size: 48px;
  line-height: 1;
  color: #fff;
  transform: translateY(-50%);
  cursor: pointer;
}

.tam-ok.sol {
  left: 0;
}

.tam-ok.sag {
  right: 0;
}

/* Beden kılavuzu paneli */
h3 {
  margin: 0;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.3px;
}

h4 {
  margin: 22px 0 14px;
  font-size: 13px;
  font-weight: 700;
}

.rehber-bedenler {
  margin: 14px 0 44px;
}

.olcu-baslik {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.olcu-baslik h3 {
  font-size: 16px;
}

.birim {
  display: flex;
  gap: 20px;
}

.birim button {
  padding: 0;
  border: none;
  background: none;
  font-size: 13px;
  color: #999;
  cursor: pointer;
}

.birim button.aktif {
  font-weight: 700;
  color: #000;
}

.olcu-liste {
  margin: 0 0 28px;
  padding: 0;
  list-style: none;
}

.olcu-liste li {
  display: flex;
  justify-content: space-between;
  padding: 6px 0;
  font-size: 12px;
}

.nasil {
  margin: 36px 0 16px;
}

.nasil-gorsel {
  width: 100%;
  display: block;
  background: var(--renk-gorsel-zemin);
}

/* Bilgi panelleri */
.metin {
  font-size: 12px;
  line-height: 1.5;
}

.metin p {
  margin: 0 0 12px;
}

.metin .soluk {
  color: #777;
}

.metin .b1 {
  margin: 0 0 14px;
  font-size: 16px;
}

.metin .b1.arali {
  margin-top: 38px;
}

.metin .b2 {
  margin: 0 0 6px;
  font-size: 12px;
}

.bolum {
  margin-bottom: 14px;
}

.secenek {
  margin-bottom: 20px;
}

.secenek p {
  margin: 2px 0 0;
}

.satir-iki {
  display: flex;
  justify-content: space-between;
  gap: 16px;
}

.yesil {
  color: #0a8a5a;
}

.vurgu {
  margin-top: 24px !important;
  font-weight: 700;
}

.liste {
  margin: 0 0 14px;
  padding-left: 18px;
}

.alt-link {
  color: #000;
  text-decoration: underline;
}

.bakim {
  margin: 20px 0 0;
  padding: 0;
  list-style: none;
}

.bakim li {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 14px;
}

/* ---- Masaüstü: yüzen bilgi kartı ve galeri düğmeleri ---- */
@media (min-width: 1024px) {
  .kontrol {
    bottom: 38px;
    gap: var(--bosluk-12);
  }

  .kontrol button {
    width: 32px;
    height: 32px;
    background: var(--renk-dugme-zemin);
  }

  /* Bütün görseller ekrana sığıyorsa oynat/durdur düğmesinin işi yok */
  .kontrol .sigar {
    display: none;
  }

  .bilgi {
    right: var(--bosluk-34);
    bottom: 38px;
    width: min(476px, calc(100% - 68px));
    padding: var(--bosluk-l);
    background: var(--renk-kutu-zemin);
  }

  .ad-satir {
    margin-top: var(--bosluk-m);
  }

  h1,
  .fiyat-kolon :deep(.base-price--boyut-normal) {
    font-size: var(--yazi-16);
  }

  .renkler {
    margin-top: var(--bosluk-l);
  }

  .renk-kutu {
    width: 28px;
    height: 28px;
    border: 2px solid var(--renk-kenar-koyu);
    padding: var(--bosluk-2);
  }

  .renk-kutu.aktif {
    border-color: var(--renk-ana);
  }

  .renk-adi {
    margin: var(--bosluk-12) 0 var(--bosluk-l);
    font-size: var(--yazi-10);
  }

  /* Ayırıcı kartın iki kenarına kadar uzanır */
  hr {
    margin: 0 calc(var(--bosluk-l) * -1) var(--bosluk-l);
  }

  .bilgi :deep(.size-selector) {
    gap: var(--bosluk-2) var(--bosluk-6);
    margin: var(--bosluk-m) calc(var(--bosluk-6) * -1) var(--bosluk-18);
  }

  .bilgi :deep(.size-selector .beden) {
    justify-content: center;
    min-width: 45px;
  }

  .bilgi .ekle {
    height: 40px;
    font-size: var(--yazi-normal);
  }

  .teslimat {
    margin-top: var(--bosluk-m);
    font-size: var(--yazi-11);
  }

  .teslimat li:last-child {
    margin-bottom: 0;
  }
}

/* ---- Mobil + tablet: tek sütun (galeri üstte, bilgi altta) ---- */
@media (max-width: 1023px) {
  .galeri-alan {
    height: auto;
    min-height: 0;
    overflow: visible;
    background: var(--renk-zemin);
  }

  .galeri {
    height: auto;
    overscroll-behavior-x: contain;
    background: #f4f4f6;
  }

  .slayt {
    flex-basis: 100%;
    height: auto;
    min-height: 0;
    overflow: hidden;
    aspect-ratio: 2 / 3;
  }

  .slayt.gorsel-yok {
    flex-basis: 100%;
  }

  /* Düğmeler görselin üstünden alıp altındaki şeride taşınır */
  .kontrol {
    position: static;
    justify-content: center;
    padding: var(--bosluk-s) 0;
    transform: none;
  }

  .kontrol button {
    width: 44px;
    height: 44px;
    border: 1px solid var(--renk-kenar);
  }

  .bilgi {
    position: static;
    width: 100%;
    max-width: 640px;
    margin: 0 auto;
    padding: var(--bosluk-m);
    background: var(--renk-zemin);
    backdrop-filter: none;
  }

  .yer-imi {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 44px;
    min-height: 44px;
  }

  h1 {
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .renk-kutu {
    width: 44px;
    height: 44px;
  }

  .renk-adi {
    flex-wrap: wrap;
  }

  hr {
    border-top-color: var(--renk-kenar);
  }

  .beden-baslik {
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--bosluk-s);
  }

  .beden-baslik button,
  .birim button {
    min-width: 44px;
    min-height: 44px;
  }

  .beden {
    justify-content: center;
    min-width: 44px;
    min-height: 44px;
  }

  .beden.tukendi {
    color: var(--renk-soluk);
  }

  .ekle {
    height: auto;
    min-height: 44px;
  }

  .alt-link {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
  }

  .bakim svg {
    flex: 0 0 auto;
  }

  .detay-alt {
    grid-template-columns: minmax(0, 1fr);
    min-height: 0;
  }

  .sol {
    padding: var(--bosluk-l) 0;
  }

  .sol img {
    width: 70%;
  }

  .sag {
    padding: var(--bosluk-s) var(--bosluk-m);
  }

  .satir {
    gap: var(--bosluk-m);
    min-height: 44px;
  }

  .oneri h2 {
    margin: var(--bosluk-xl) var(--bosluk-m) var(--bosluk-m);
  }

  /* Öneriler yatay kaydırılan şerit olur */
  .grid {
    display: flex;
    gap: var(--bosluk-s);
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scroll-snap-type: x mandatory;
  }

  .grid > * {
    flex: 0 0 30%;
    scroll-snap-align: start;
  }

  .tam img {
    max-width: 100vw;
  }

  .tam-kapat {
    top: var(--bosluk-s);
    right: var(--bosluk-s);
    z-index: 1;
    width: 44px;
    height: 44px;
  }

  .tam-ok {
    min-width: 44px;
    min-height: 56px;
    padding: 0 var(--bosluk-s);
    text-shadow: 0 0 6px #000;
  }
}

@media (min-width: 768px) and (max-width: 1023px) {
  /* Tablette yan yana iki görsel */
  .slayt {
    flex-basis: 50%;
  }

  .kontrol .sigar {
    display: none;
  }

  .detay-alt {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .sag {
    padding: var(--bosluk-l);
  }
}

@media (max-width: 767px) {
  .grid > * {
    flex-basis: 44%;
  }
}
</style>