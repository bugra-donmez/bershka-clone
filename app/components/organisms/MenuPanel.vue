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

const influencerGruplari = [
  {
    baslik: '',
    gorsel: 'https://placehold.co/580x540?text=Get+the+look',
    ogeler: ['PARTY', 'COZY', 'TRENDY', 'CASUAL', 'KNITWEAR', 'FAUX FUR', 'DENIM', 'VIRAL', 'TAILORING', 'LEATHER-LOOK', 'BERSHKA ACTIVE']
  },
  {
    baslik: 'GET THE LOOK MEN',
    gorsel: 'https://placehold.co/580x540?text=Get+the+look+men',
    ogeler: ['STREETWEAR', 'CASUAL', 'BASIC', 'DENIM', 'TRACKSUIT', 'TAILORING', 'LEATHER-LOOK', 'PARTY']
  }
]

const alt = ['HEDİYE KARTI', 'MMBRS', 'NEWSLETTER', 'YARDIM']

function aramayaGec() {
  arayuz.menuKapat()
  arayuz.aramaAc()
}

function escKapat(e: KeyboardEvent) {
  if (e.key === 'Escape') arayuz.menuKapat()
}

onMounted(() => window.addEventListener('keydown', escKapat))
onUnmounted(() => window.removeEventListener('keydown', escKapat))
</script>

<template>
  <Transition name="menu">
    <div v-if="arayuz.menuPaneli" class="kaplama">
      <aside class="panel">
        <button type="button" class="arama" @click="aramayaGec">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          BURADA ARA
        </button>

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
            <a v-for="a in alt" :key="a" href="#" @click.prevent>
              <IkonNokta v-if="a === 'MMBRS'" :boyut="16" />
              {{ a }}
            </a>
          </div>
        </div>

        <!-- BY INFLUENCERS -->
        <div v-else class="influencer">
          <section v-for="(g, i) in influencerGruplari" :key="i" class="inf-grup">
            <a href="#" class="inf-gorsel" @click.prevent>
              <img :src="g.gorsel" alt="" />
              <span>HEPSİNİ KEŞFET</span>
            </a>

            <div class="inf-liste">
              <p v-if="g.baslik" class="inf-baslik">{{ g.baslik }}</p>
              <a v-for="o in g.ogeler" :key="o" href="#" @click.prevent>{{ o }}</a>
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
  flex: 0 0 min(100%, 614px);
  overflow-y: auto;
  background: #fff;
}

.perde {
  flex: 1;
  background: rgba(0, 0, 0, 0.5);
}

.arama {
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;
  height: 40px;
  padding: 0 32px;
  border: none;
  border-top: 1px solid var(--renk-ana);
  border-bottom: 1px solid var(--renk-ana);
  background: #fff;
  font-size: 12px;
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
  padding: 16px 32px 24px;
  border-bottom: 1px solid var(--renk-kenar);
}

.vurgular a {
  display: block;
  font-size: 24px;
  font-weight: 700;
  line-height: 44px;
}

.vurgular a.kirmizi {
  color: #d62828;
}

.grup {
  padding: 0 32px 20px;
}

.grup.ilk {
  padding-top: 32px;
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
  padding: 24px 32px 20px;
  border-top: 1px solid var(--renk-kenar);
}

.bolum h3 {
  margin: 0 0 16px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.3px;
  color: #777;
}

.alt {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding: 24px 32px 40px;
  border-top: 1px solid var(--renk-kenar);
}

.alt a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border: 1px solid #999;
  font-size: 12px;
}

.influencer {
  padding: 32px 32px 40px;
}

.inf-grup {
  display: flex;
  gap: 32px;
  margin-bottom: 72px;
}

.inf-gorsel {
  position: relative;
  flex: 0 0 291px;
  aspect-ratio: 364 / 338;
  overflow: hidden;
}

.inf-gorsel img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  background: var(--renk-gorsel-zemin);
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

.inf-liste a {
  display: block;
  font-size: 12px;
  line-height: 26px;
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