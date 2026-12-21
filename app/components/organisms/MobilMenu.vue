<script setup lang="ts">
import type { MenuIcerik } from '~/utils/menu'

// Küçük ekran (1023px ve altı) hamburger menüsü: soldan açılan panel. Kategori verisi
// masaüstü menüyle aynıdır (`KADIN_MENU`, `ERKEK_MENU`) ve bağlantılar aynı yollara gider.
// Giriş durumu ve sepet adedi `useIstemciHazir` sonrası çizilir (hidrasyon farkı olmaz).
const arayuz = useArayuzStore()
const kullanici = useKullaniciStore()
const sepet = useSepetStore()
const route = useRoute()
const istemciHazir = useIstemciHazir()

const kutu = ref<HTMLElement | null>(null)
const baslikId = useId()
const acik = computed(() => arayuz.mobilMenuAcik)

const girisli = computed(() => istemciHazir.value && !!kullanici.kullanici)
const sepetAdedi = computed(() => (istemciHazir.value ? sepet.toplamAdet : 0))

interface MenuGrubu {
  anahtar: 'kadin' | 'erkek'
  ad: string
  menu: MenuIcerik
}

const gruplar: MenuGrubu[] = [
  { anahtar: 'kadin', ad: 'KADIN', menu: KADIN_MENU },
  { anahtar: 'erkek', ad: 'ERKEK', menu: ERKEK_MENU }
]

// Akordeon: aynı anda tek bölüm açık
const acikBolum = ref<string | null>(null)

function bolumDegistir(anahtar: string) {
  acikBolum.value = acikBolum.value === anahtar ? null : anahtar
}

function kapat() {
  arayuz.mobilMenuKapat()
}

function aramaAc() {
  kapat()
  arayuz.aramaAc()
}

function girisAc() {
  kapat()
  arayuz.hesapAc()
}

function sepetAc() {
  kapat()
  arayuz.miniSepetAc()
}

// Açılırken bulunulan cinsiyetin bölümü açık gelir
watch(acik, (a) => {
  if (!a) return
  const yol = route.path
  acikBolum.value = yol.startsWith('/kadin') ? 'kadin' : yol.startsWith('/erkek') ? 'erkek' : null
})

// Sayfa değişince kapanır
watch(() => route.fullPath, kapat)

// Masaüstü genişliğine geçilince kapanır (kaydırma kilidi kalmasın)
let masaustuSorgusu: MediaQueryList | null = null

function masaustuDegisti(e: MediaQueryListEvent) {
  if (e.matches) kapat()
}

onMounted(() => {
  masaustuSorgusu = window.matchMedia('(min-width: 1024px)')
  masaustuSorgusu.addEventListener('change', masaustuDegisti)
})

onUnmounted(() => masaustuSorgusu?.removeEventListener('change', masaustuDegisti))

const { tusBasildi } = useDialogOdak(kutu, () => acik.value)
useEscKapat(kapat, () => acik.value)
</script>

<template>
  <Transition name="mobil-menu">
    <div v-if="acik" class="kaplama" @click.self="kapat">
      <aside
        id="mobil-menu"
        ref="kutu"
        class="panel"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="baslikId"
        @keydown="tusBasildi"
      >
        <div class="ust">
          <h2 :id="baslikId">MENÜ</h2>
          <button type="button" class="kapat" aria-label="Menüyü kapat" @click="kapat">
            <BaseIcon ad="kapat" :kalinlik="2.2" />
          </button>
        </div>

        <SearchTrigger class="arama" aria-label="Burada ara" @click="aramaAc" />

        <nav aria-label="Ana menü">
          <div v-for="g in gruplar" :key="g.anahtar" class="bolum">
            <button
              type="button"
              class="bolum-baslik"
              :aria-expanded="acikBolum === g.anahtar"
              :aria-controls="`mobil-menu-${g.anahtar}`"
              @click="bolumDegistir(g.anahtar)"
            >
              <span>{{ g.ad }}</span>
              <span class="ok" :class="{ acik: acikBolum === g.anahtar }">
                <BaseIcon ad="ok-asagi" :boyut="18" />
              </span>
            </button>

            <div v-if="acikBolum === g.anahtar" :id="`mobil-menu-${g.anahtar}`" class="icerik">
              <NuxtLink :to="`/${g.anahtar}`" class="tumu" @click="kapat">TÜMÜNÜ GÖR</NuxtLink>

              <NuxtLink
                v-for="v in g.menu.vurgular"
                :key="v.slug"
                :to="`/${g.anahtar}/${v.slug}`"
                class="vurgu"
                :class="{ kirmizi: v.kirmizi }"
                @click="kapat"
              >
                {{ v.ad }}
              </NuxtLink>

              <template v-for="(grup, i) in g.menu.kategoriGruplari" :key="i">
                <NuxtLink v-for="k in grup" :key="k.slug" :to="`/${g.anahtar}/${k.slug}`" @click="kapat">
                  {{ k.ad }}
                </NuxtLink>
              </template>

              <p class="alt-baslik">ÖNERİLENLER</p>
              <NuxtLink v-for="k in g.menu.onerilenler" :key="k.slug" :to="`/${g.anahtar}/${k.slug}`" @click="kapat">
                {{ k.ad }}
              </NuxtLink>

              <p class="alt-baslik">ÖZEL PROJELER</p>
              <NuxtLink v-for="k in g.menu.ozelProjeler" :key="k.slug" :to="`/${g.anahtar}/${k.slug}`" @click="kapat">
                {{ k.ad }}
              </NuxtLink>
            </div>
          </div>
        </nav>

        <div class="hesap">
          <NuxtLink v-if="girisli" to="/hesap" @click="kapat">HESABIM</NuxtLink>
          <button v-else type="button" @click="girisAc">OTURUM AÇ</button>

          <NuxtLink to="/favoriler" @click="kapat">FAVORİLER</NuxtLink>

          <button type="button" @click="sepetAc">SEPET<template v-if="sepetAdedi > 0"> ({{ sepetAdedi }})</template></button>
        </div>
      </aside>
    </div>
  </Transition>
</template>

<style scoped>
.kaplama {
  position: fixed;
  inset: 0;
  z-index: var(--z-panel);
  background: var(--renk-perde-20);
}

.panel {
  display: flex;
  flex-direction: column;
  width: min(100%, 360px);
  height: 100%;
  overflow-y: auto;
  background: var(--renk-zemin);
}

.ust {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: var(--header-yukseklik);
  padding: 0 var(--bosluk-m);
  border-bottom: 1px solid var(--renk-kenar);
}

h2 {
  margin: 0;
  font-size: var(--yazi-kucuk);
  font-weight: 700;
  letter-spacing: var(--harf-araligi-ince);
}

.kapat {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  margin-right: calc(var(--bosluk-s) * -1);
  padding: 0;
  border: none;
  background: none;
  color: var(--renk-ana);
  cursor: pointer;
}

.arama {
  display: flex;
  align-items: center;
  gap: var(--bosluk-12);
  width: 100%;
  min-height: 44px;
  padding: 0 var(--bosluk-m);
  border: none;
  border-bottom: 1px solid var(--renk-kenar);
  background: var(--renk-zemin);
  font-size: var(--yazi-kucuk);
  font-weight: 500;
  letter-spacing: var(--harf-araligi-ince);
  text-align: left;
  color: var(--renk-ana);
  cursor: pointer;
}

.bolum {
  border-bottom: 1px solid var(--renk-kenar);
}

.bolum-baslik {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 52px;
  padding: 0 var(--bosluk-m);
  border: none;
  background: none;
  font-size: var(--yazi-buyuk);
  font-weight: 700;
  text-align: left;
  color: var(--renk-ana);
  cursor: pointer;
}

.ok {
  display: flex;
  transition: transform var(--sure-gecis);
}

.ok.acik {
  transform: rotate(180deg);
}

.icerik {
  padding: 0 var(--bosluk-m) var(--bosluk-m);
}

.icerik a {
  display: flex;
  align-items: center;
  min-height: 44px;
  font-size: var(--yazi-orta);
  color: var(--renk-ana);
  text-decoration: none;
}

.icerik a.tumu,
.icerik a.vurgu {
  font-weight: 700;
}

.icerik a.kirmizi {
  color: var(--renk-indirim);
}

.alt-baslik {
  margin: var(--bosluk-m) 0 var(--bosluk-4);
  font-size: var(--yazi-kucuk);
  font-weight: 700;
  letter-spacing: var(--harf-araligi-ince);
  color: var(--renk-soluk);
}

.hesap {
  display: flex;
  flex-direction: column;
  padding: var(--bosluk-s) var(--bosluk-m) var(--bosluk-l);
}

.hesap a,
.hesap button {
  display: flex;
  align-items: center;
  min-height: 48px;
  padding: 0;
  border: none;
  background: none;
  font-size: var(--yazi-kucuk);
  font-weight: 700;
  letter-spacing: var(--harf-araligi-ince);
  text-align: left;
  color: var(--renk-ana);
  text-decoration: none;
  cursor: pointer;
}

.mobil-menu-enter-active,
.mobil-menu-leave-active {
  transition: opacity var(--sure-gecis);
}

.mobil-menu-enter-active .panel,
.mobil-menu-leave-active .panel {
  transition: transform var(--sure-gecis);
}

.mobil-menu-enter-from,
.mobil-menu-leave-to {
  opacity: 0;
}

.mobil-menu-enter-from .panel,
.mobil-menu-leave-to .panel {
  transform: translateX(-40px);
}

/* Masaüstünde hiç görünmez */
@media (min-width: 1024px) {
  .kaplama {
    display: none;
  }
}
</style>
