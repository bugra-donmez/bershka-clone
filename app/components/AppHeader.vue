<script setup lang="ts">
const sepet = useSepetStore()
const kullanici = useKullaniciStore()
const arayuz = useArayuzStore()

const route = useRoute()

const menuOgeleri = [
  { anahtar: 'kadin', ad: 'KADIN', hedef: '/kadin' },
  { anahtar: 'erkek', ad: 'ERKEK', hedef: '/erkek' },
  { anahtar: 'influencers', ad: 'BY INFLUENCERS', hedef: '' }
] as const

type MenuOgesi = (typeof menuOgeleri)[number]

// Panel açıksa o menü, değilse bulunduğun sayfaya göre aktif olur
function aktifMi(o: MenuOgesi) {
  if (arayuz.menuPaneli) return arayuz.menuPaneli === o.anahtar
  return !!o.hedef && route.path.startsWith(o.hedef)
}

async function menuTikla(o: MenuOgesi) {
  if (arayuz.menuPaneli === o.anahtar) {
    arayuz.menuKapat()
    return
  }
  arayuz.menuAc(o.anahtar)
  if (o.hedef && route.path !== o.hedef) await navigateTo(o.hedef)
}

const gorunenAd = computed(() => {
  const k = kullanici.kullanici
  const kaynak = k?.ad || k?.email?.split('@')[0] || ''
  return (kaynak.split(' ')[0] ?? '').toLocaleUpperCase('tr')
})
</script>

<template>
  <header class="header">
    <NuxtLink to="/" class="logo">BERSHKA</NuxtLink>

    <nav class="menu">
  <button
    v-for="o in menuOgeleri"
    :key="o.anahtar"
    type="button"
    :class="{ aktif: aktifMi(o) }"
    @click="menuTikla(o)"
  >
    {{ o.ad }}
  </button>
</nav>

    <button v-if="!arayuz.menuPaneli" type="button" class="arama" @click="arayuz.aramaAc()">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.5-3.5" />
      </svg>
      <span>BURADA ARA</span>
    </button>

    <div class="sag">
      <NuxtLink v-if="kullanici.kullanici" to="/hesap" class="oge">
        <IkonNokta :boyut="20" />
        {{ gorunenAd }}
      </NuxtLink>

      <button v-else type="button" class="oge" @click="arayuz.hesapAc()">
        <IkonNokta :boyut="20" />
        OTURUM AÇ
      </button>

      <NuxtLink to="/sepet" class="oge">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <path d="M4 8h11v13H4z" />
          <path d="M15 12h5V3h-9v5" />
          <text
            v-if="sepet.toplamAdet > 0"
            x="9.5"
            y="17.5"
            text-anchor="middle"
            font-size="9"
            font-weight="700"
            fill="currentColor"
            stroke="none"
          >
            {{ sepet.toplamAdet }}
          </text>
        </svg>
        SEPET
      </NuxtLink>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  height: var(--header-yukseklik);
  padding: 0 32px;
  background: var(--renk-zemin);
  border-bottom: 1px solid var(--renk-kenar);
}

.logo {
  margin-right: 40px;
  font-size: 26px;
  font-weight: 800;
  letter-spacing: -0.5px;
  line-height: 1;
  color: var(--renk-ana);
  text-decoration: none;
}

.menu {
  display: flex;
  align-items: stretch;
  align-self: stretch;
  gap: 25px;
}

.menu button {
  display: flex;
  align-items: center;
  padding: 0;
  border: none;
  border-bottom: 2px solid transparent;
  background: none;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.3px;
  white-space: nowrap;
  color: #767676;
  cursor: pointer;
}

.menu button:hover {
  color: var(--renk-ana);
}

.menu button.aktif {
  color: var(--renk-ana);
  border-bottom-color: var(--renk-ana);
}

.arama {
  display: flex;
  align-items: center;
  align-self: stretch;
  gap: 12px;
  width: 250px;
  margin-left: 24px;
  padding: 0 20px;
  border: none;
  border-left: 1px solid var(--renk-ana);
  border-right: 1px solid var(--renk-ana);
  background: transparent;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.3px;
  color: var(--renk-ana);
  cursor: pointer;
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
</style>