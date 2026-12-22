<script setup lang="ts">
const kullanici = useKullaniciStore()
const profil = useProfilStore()
const route = useRoute()

const ad = computed(() => {
  const k = kullanici.kullanici
  const kaynak = profil.profil.ad || k?.ad || k?.email?.split('@')[0] || ''
  return (kaynak.split(' ')[0] ?? '').toLocaleUpperCase('tr')
})

const menu = [
  { to: '/hesap', ad: 'PROFİLİM', rozet: '' },
  { to: '/hesap/siparislerim', ad: 'SİPARİŞLERİM', rozet: '' },
  { to: '/hesap/iadeler', ad: 'İADELER', rozet: '' },
  { to: '/hesap/bakiye', ad: 'BAKİYE VE HESAP HAREKETLERİ', rozet: '' },
  { to: '/hesap/adreslerim', ad: 'ADRESLERİM', rozet: '' },
  { to: '/hesap/yorumlarim', ad: 'YORUMLARIM', rozet: '' },
  { to: '/hesap/bilgilerim', ad: 'BİLGİLERİM', rozet: 'HESABINI DOĞRULA' }
]

// Küçük ekranda menü yatay kayar: aktif sekme görünür alana getirilir (masaüstünde kayma yok, etkisiz)
const gezinti = ref<HTMLElement | null>(null)

function aktifiGoster() {
  const nav = gezinti.value
  const aktif = nav?.querySelector<HTMLElement>('.aktif')
  if (!nav || !aktif) return
  nav.scrollLeft = aktif.offsetLeft - (nav.clientWidth - aktif.offsetWidth) / 2
}

onMounted(aktifiGoster)
watch(() => route.path, aktifiGoster, { flush: 'post' })

async function cikis() {
  await kullanici.cikisYap()
  await navigateTo('/')
}
</script>

<template>
  <aside class="sol">
    <h1>
      <BaseDot :boyut="26" />
      MERHABA, {{ ad }}!
    </h1>

    <nav ref="gezinti" aria-label="Hesap menüsü">
      <NuxtLink v-for="m in menu" :key="m.to" :to="m.to" :class="{ aktif: route.path === m.to }">
        {{ m.ad }}
        <BaseBadge v-if="m.rozet" variant="altin">{{ m.rozet }}</BaseBadge>
      </NuxtLink>

      <button type="button" class="cikis" @click="cikis">OTURUMU KAPAT</button>
    </nav>
  </aside>
</template>

<style scoped>
h1 {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 0 0 40px;
  font-size: 28px;
  font-weight: 700;
}

nav {
  display: flex;
  flex-direction: column;
  padding-left: 39px;
}

nav a,
.cikis {
  padding: 14px 0;
  border: none;
  background: none;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.3px;
  text-align: left;
  color: #777;
  text-decoration: none;
  cursor: pointer;
}

nav a.aktif,
.cikis {
  color: #000;
}

nav a:hover {
  color: #000;
}

.cikis {
  margin-top: 18px;
}

@media (max-width: 1023px) {
  h1 {
    gap: var(--bosluk-10);
    margin: 0 0 var(--bosluk-s);
    font-size: var(--yazi-buyuk);
    overflow-wrap: anywhere;
  }

  /* position: offsetLeft hesabı nav'a göre olsun */
  nav {
    position: relative;
    flex-direction: row;
    gap: var(--bosluk-l);
    padding-left: 0;
    border-bottom: 1px solid var(--renk-kenar);
    overflow-x: auto;
    scrollbar-width: none;
  }

  nav::-webkit-scrollbar {
    display: none;
  }

  nav a,
  .cikis {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    min-height: 44px;
    padding: 0;
    border-bottom: 2px solid transparent;
    white-space: nowrap;
  }

  nav a.aktif {
    border-bottom-color: var(--renk-ana);
  }

  .cikis {
    margin-top: 0;
  }
}
</style>
