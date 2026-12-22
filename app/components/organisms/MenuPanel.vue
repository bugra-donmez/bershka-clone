<script setup lang="ts">
const arayuz = useArayuzStore()
const route = useRoute()

const anaSayfalar = ['/kadin', '/erkek', '/by-influencers']

// Menünün kendi sayfaları dışına geçilince paneli kapat
watch(
  () => route.path,
  (yol) => {
    if (!anaSayfalar.includes(yol)) arayuz.menuKapat()
  }
)

const cinsiyetMenusu = computed(() => {
  if (arayuz.menuPaneli === 'kadin') return KADIN_MENU
  if (arayuz.menuPaneli === 'erkek') return ERKEK_MENU
  return null
})

// `yol` boşsa uygun kategori yoktur; öğe düz yazı olarak çizilir
const influencerGruplari = [
  {
    baslik: '',
    gorsel: '/gorseller/menu/kadin-kombin.jpg',
    hedef: '/kadin/hepsi',
    ogeler: [
      { ad: 'GECE', yol: '/kadin/ayakkabi' },
      { ad: 'RAHAT', yol: '/kadin/sweatshirt' },
      { ad: 'TREND', yol: '/kadin/yeni' },
      { ad: 'GÜNLÜK', yol: '/kadin/tisort' },
      { ad: 'ÖRGÜ', yol: '' },
      { ad: 'SUNİ KÜRK', yol: '' },
      { ad: 'DENİM', yol: '/kadin/jean' },
      { ad: 'POPÜLER', yol: '/kadin/hepsi' },
      { ad: 'TERZİ KESİM', yol: '/kadin/pantolon' },
      { ad: 'DERİ GÖRÜNÜMLÜ', yol: '/kadin/ceket' },
      { ad: 'AKTİF GİYİM', yol: '/kadin/sweatshirt' }
    ]
  },
  {
    baslik: 'ERKEK KOMBİNLERİ',
    gorsel: '/gorseller/menu/erkek-kombin.jpg',
    hedef: '/erkek/hepsi',
    ogeler: [
      { ad: 'SOKAK STİLİ', yol: '/erkek/pantolon' },
      { ad: 'GÜNLÜK', yol: '/erkek/tisort' },
      { ad: 'TEMEL PARÇALAR', yol: '/erkek/tisort' },
      { ad: 'DENİM', yol: '/erkek/jean' },
      { ad: 'EŞOFMAN', yol: '/erkek/sweatshirt' },
      { ad: 'TERZİ KESİM', yol: '/erkek/pantolon' },
      { ad: 'DERİ GÖRÜNÜMLÜ', yol: '/erkek/ceket' },
      { ad: 'GECE', yol: '/erkek/gomlek' }
    ]
  }
]

const alt = [
  { ad: 'HEDİYE KARTI', yol: '' },
  { ad: 'ÜYELİK', yol: '/hesap' },
  { ad: 'BÜLTEN', yol: '' },
  { ad: 'YARDIM', yol: '/sss' }
]

function aramayaGec() {
  arayuz.menuKapat()
  arayuz.aramaAc()
}

useEscKapat(() => arayuz.menuKapat())
</script>

<template>
  <Transition name="menu">
    <div v-if="arayuz.menuPaneli" class="kaplama">
      <aside class="panel">
        <SearchTrigger class="arama" @click="aramayaGec" />

        <!-- KADIN ve ERKEK -->
        <div v-if="cinsiyetMenusu && arayuz.menuPaneli !== 'influencers'" class="liste">
          <div class="vurgular">
            <NuxtLink
              v-for="v in cinsiyetMenusu.vurgular"
              :key="v.slug"
              :to="`/${arayuz.menuPaneli}/${v.slug}`"
              :class="{ kirmizi: v.kirmizi }"
            >
              {{ v.ad }}
            </NuxtLink>
          </div>

          <div v-for="(grup, i) in cinsiyetMenusu.kategoriGruplari" :key="i" class="grup" :class="{ ilk: i === 0 }">
            <NuxtLink v-for="k in grup" :key="k.slug" :to="`/${arayuz.menuPaneli}/${k.slug}`">
              {{ k.ad }}
            </NuxtLink>
          </div>

          <div class="bolum">
            <h3>ÖNERİLENLER</h3>
            <NuxtLink v-for="k in cinsiyetMenusu.onerilenler" :key="k.slug" :to="`/${arayuz.menuPaneli}/${k.slug}`">
              {{ k.ad }}
            </NuxtLink>
          </div>

          <div class="bolum">
            <h3>ÖZEL PROJELER</h3>
            <NuxtLink v-for="k in cinsiyetMenusu.ozelProjeler" :key="k.slug" :to="`/${arayuz.menuPaneli}/${k.slug}`">
              {{ k.ad }}
            </NuxtLink>
          </div>

          <div class="alt">
            <BaseLink v-for="a in alt" :key="a.ad" :to="a.yol">
              <BaseDot v-if="a.ad === 'ÜYELİK'" :boyut="16" />
              {{ a.ad }}
            </BaseLink>
          </div>
        </div>

        <!-- SEÇKİLER -->
        <div v-else class="influencer">
          <section v-for="(g, i) in influencerGruplari" :key="i" class="inf-grup">
            <BaseLink :to="g.hedef" class="inf-gorsel">
              <BaseImage :src="g.gorsel" alt="" blok zemin />
              <span>HEPSİNİ KEŞFET</span>
            </BaseLink>

            <div class="inf-liste">
              <p v-if="g.baslik" class="inf-baslik">{{ g.baslik }}</p>
              <BaseLink v-for="o in g.ogeler" :key="o.ad" :to="o.yol">{{ o.ad }}</BaseLink>
            </div>
          </section>
        </div>
      </aside>

      <div class="perde" @click="arayuz.menuKapat()" />
    </div>
  </Transition>
</template>

<style scoped>
.kaplama {
  position: fixed;
  top: var(--header-yukseklik);
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 45;
  display: flex;
}

.panel {
  flex: 0 0 var(--menu-genislik);
  overflow-y: auto;
  background: var(--renk-zemin);
}

.perde {
  flex: 1;
  background: var(--renk-perde-55);
}

.arama {
  display: flex;
  align-items: center;
  gap: var(--bosluk-14);
  width: 100%;
  height: 40px;
  padding: 0 var(--menu-bosluk);
  border: none;
  border-bottom: 1px solid var(--renk-ana);
  background: var(--renk-zemin);
  font-size: var(--yazi-orta);
  font-weight: 500;
  letter-spacing: 0.3px;
  text-align: left;
  color: var(--renk-ana);
  cursor: pointer;
}

.liste a,
.inf-liste a {
  color: var(--renk-ana);
  text-decoration: none;
}

.vurgular {
  padding: var(--bosluk-m) var(--menu-bosluk) var(--bosluk-m);
  border-bottom: 1px solid var(--renk-kenar);
}

.vurgular a {
  display: block;
  font-size: 26px;
  font-weight: 700;
  line-height: 44px;
}

.vurgular a.kirmizi {
  color: var(--renk-indirim);
}

.grup {
  padding: 0 var(--menu-bosluk) var(--bosluk-22);
}

.grup.ilk {
  padding-top: var(--bosluk-l);
}

.grup a,
.bolum a {
  display: block;
  font-size: 12px;
  line-height: 26px;
  letter-spacing: 0.2px;
}

.vurgular a:hover,
.grup a:hover,
.bolum a:hover,
.inf-liste a:hover {
  opacity: 0.6;
}

.bolum {
  padding: var(--bosluk-l) var(--menu-bosluk) var(--bosluk-22);
  border-top: 1px solid var(--renk-kenar);
}

.bolum h3 {
  margin: 0 0 var(--bosluk-12);
  font-size: var(--yazi-normal);
  font-weight: 700;
  letter-spacing: var(--harf-araligi-ince);
  color: var(--renk-soluk);
}

.alt {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding: var(--bosluk-l) var(--menu-bosluk) 40px;
  border-top: 1px solid var(--renk-kenar);
}

.alt a,
.alt .pasif {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border: 1px solid #999;
  font-size: 12px;
}

.influencer {
  padding: var(--bosluk-xl) var(--menu-bosluk) 40px;
}

.inf-grup {
  display: flex;
  gap: var(--bosluk-l);
  margin-bottom: 72px;
}

/* Panel 1024px'te ~410px'e iner: görsel de orantılı daralır */
.inf-gorsel {
  position: relative;
  flex: 0 1 291px;
  align-self: flex-start;
  min-width: 0;
  aspect-ratio: 364 / 338;
  overflow: hidden;
}

.inf-gorsel img {
  width: 100%;
  height: 100%;
}

.inf-gorsel span {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 700;
  color: #fff;
  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.5);
}

.inf-liste {
  padding-top: 24px;
}

.inf-baslik {
  margin: 0 0 24px;
  font-size: 12px;
  font-weight: 700;
  color: #aaa;
}

.inf-liste a,
.inf-liste .pasif {
  display: block;
  font-size: 12px;
  line-height: 26px;
}

/* Masaüstü menü paneli küçük ekranda yok; orada MobilMenu kullanılır */
@media (max-width: 1023px) {
  .kaplama {
    display: none;
  }
}

.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.15s;
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
}
</style>