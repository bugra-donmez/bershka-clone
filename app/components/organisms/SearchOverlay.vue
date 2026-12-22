<script setup lang="ts">
const arayuz = useArayuzStore()
const kullanici = useKullaniciStore()
const sepet = useSepetStore()
const route = useRoute()

const katalog = useKatalogStore()
const urunler = computed(() => katalog.urunler)
// Sayfa ürünleri zaten yüklediyse istek atmaz; hata olursa öneri şeridi boş kalır
onMounted(() => { katalog.tumunuGetir().catch(() => {}) })

const metin = ref('')
const girdi = ref<HTMLInputElement | null>(null)

const gorunenAd = computed(() => {
  const k = kullanici.kullanici
  const kaynak = k?.ad || k?.email?.split('@')[0] || ''
  return (kaynak.split(' ')[0] ?? '').toLocaleUpperCase('tr')
})

// Boşken gösterilen şerit
const onerilenUrunler = computed(() => (urunler.value ?? []).slice(0, 5))

// Yazarken çıkan öneriler: eşleşen ürün adları
const oneriler = computed(() => {
  if (!metin.value.trim()) return []
  const adlar = (urunler.value ?? [])
    .filter(u => aramaEslesir(u, metin.value))
    .map(u => u.ad.toLocaleUpperCase('tr'))
  return [...new Set(adlar)].slice(0, 6)
})

watch(
  () => arayuz.aramaPaneli,
  async (acik) => {
    if (!acik) return
    metin.value = ''
    await nextTick()
    girdi.value?.focus()
  }
)

// Başka sayfaya geçilince katmanı kapat
watch(() => route.fullPath, () => arayuz.aramaKapat())

async function git(q: string) {
  const t = q.trim()
  arayuz.aramaKapat()
  await navigateTo(t ? { path: '/arama', query: { q: t } } : '/arama')
}

function temizle() {
  metin.value = ''
  girdi.value?.focus()
}

function girisAc() {
  arayuz.aramaKapat()
  arayuz.hesapAc()
}

useEscKapat(() => arayuz.aramaKapat())

// Sepet düğmesi: arama katmanı kapanır, mini sepet açılır
function sepetAc() {
  arayuz.aramaKapat()
  arayuz.miniSepetAc()
}

// Arama katmanı kapanır, önizleme açılır (üst üste iki katman olmasın)
function onizle(urunId: number) {
  arayuz.aramaKapat()
  arayuz.onizlemeAc(urunId)
}
</script>

<template>
  <Transition name="arama">
    <div v-if="arayuz.aramaPaneli" class="katman" role="dialog" aria-label="Arama">
      <div class="ust">
        <NuxtLink to="/" class="logo">BERSHKA</NuxtLink>

        <div class="sag">
          <button type="button" class="oge" @click="arayuz.aramaKapat()">
            <BaseIcon ad="kapat" :kalinlik="2.2" />
            KAPAT
          </button>

          <AccountLink class="oge ikon-oge" :girisli="!!kullanici.kullanici" :ad="gorunenAd" @giris="girisAc" />

          <CartLink class="oge ikon-oge" :adet="sepet.toplamAdet" @ac="sepetAc" />
        </div>
      </div>

      <div class="govde">
        <form class="kutu" @submit.prevent="git(metin)">
          <BaseIcon ad="ara" :boyut="24" />

          <input
            ref="girdi"
            v-model="metin"
            type="text"
            placeholder="BURAYA YAZ"
            autocomplete="off"
          />

          <button v-if="metin" type="button" class="temizle" aria-label="Temizle" @click="temizle">
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="10" fill="#777" />
              <path d="M8 8l8 8M16 8l-8 8" stroke="#fff" stroke-width="2" />
            </svg>
          </button>
        </form>

        <template v-if="metin.trim()">
          <ul v-if="oneriler.length" class="oneriler">
            <li v-for="o in oneriler" :key="o">
              <button type="button" @click="git(o)">
                <BaseIcon ad="ara" :boyut="16" />
                {{ o }}
              </button>
            </li>
          </ul>
          <p v-else class="sonuc-yok">Sonuç bulunamadı.</p>
        </template>

        <section v-else class="onerilen">
          <h2>İLGİNİ ÇEKEBİLİR</h2>
          <div class="grid odak-grubu">
            <ProductCard v-for="u in onerilenUrunler" :key="u.id" :urun="u" @onizle="onizle" />
          </div>
        </section>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.katman {
  position: fixed;
  inset: 0;
  z-index: 150;
  overflow-y: auto;
  background: #fff;
}

.ust {
  display: flex;
  align-items: center;
  height: var(--header-yukseklik);
  padding: 0 32px;
}

.logo {
  font-size: 26px;
  font-weight: 800;
  letter-spacing: -0.5px;
  line-height: 1;
  color: var(--renk-ana);
  text-decoration: none;
}

.sag {
  display: flex;
  align-items: center;
  gap: 32px;
  margin-left: auto;
}

.oge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0;
  border: none;
  background: none;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.3px;
  color: var(--renk-ana);
  text-decoration: none;
  cursor: pointer;
}

.oge:hover {
  opacity: 0.6;
}

.kutu {
  display: flex;
  align-items: center;
  gap: 16px;
  margin: 16px 32px 0;
  padding-bottom: 14px;
  border-bottom: 1px solid #999;
}

.kutu input {
  flex: 1;
  min-width: 0;
  padding: 0;
  border: none;
  outline: none;
  background: transparent;
  font-size: 28px;
  font-weight: 700;
  letter-spacing: 0.3px;
  text-transform: uppercase;
}

.kutu input::placeholder {
  color: #b3b3b3;
  opacity: 1;
}

.temizle {
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
}

.oneriler {
  margin: 24px 32px 0;
  padding: 0;
  list-style: none;
}

.oneriler button {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 14px 0;
  border: none;
  background: none;
  font-size: 12px;
  letter-spacing: 0.3px;
  text-align: left;
  color: var(--renk-ana);
  cursor: pointer;
}

.oneriler button:hover {
  text-decoration: underline;
}

.sonuc-yok {
  margin: 32px;
  font-size: 13px;
  color: var(--renk-yazi-soluk);
}

.onerilen h2 {
  margin: 56px 0 28px;
  font-size: 24px;
  font-weight: 700;
  text-align: center;
}

.grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
}

/* ---- Tablet ---- */
@media (min-width: 768px) and (max-width: 1023px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* ---- Mobil + tablet: tam genişlik, taşmayan düzen ---- */
@media (max-width: 1023px) {
  .ust {
    height: var(--header-yukseklik);
    padding: 0 var(--bosluk-m);
  }

  .logo {
    font-size: 22px;
  }

  .sag {
    gap: var(--bosluk-m);
  }

  .oge {
    min-height: 44px;
  }

  .kutu {
    margin: var(--bosluk-m) var(--bosluk-m) 0;
  }

  .oneriler {
    margin: var(--bosluk-l) var(--bosluk-m) 0;
  }

  .sonuc-yok {
    margin: var(--bosluk-xl) var(--bosluk-m);
  }
}

@media (max-width: 767px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .kutu input {
    font-size: 20px;
  }

  .onerilen h2 {
    margin: var(--bosluk-xl) 0 var(--bosluk-m);
    font-size: 18px;
  }

  /* 320px'te hesap ve sepet yazıları sığmaz: yalnızca simge kalır */
  .ikon-oge {
    justify-content: center;
    min-width: 44px;
    gap: 0;
    font-size: 0;
  }
}

.arama-enter-active,
.arama-leave-active {
  transition: opacity 0.2s;
}

.arama-enter-from,
.arama-leave-to {
  opacity: 0;
}
</style>