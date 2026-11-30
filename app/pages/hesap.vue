<script setup lang="ts">
const kullanici = useGirisGerekli()
const profil = useProfilStore()
const route = useRoute()

watch(
  () => kullanici.kullanici,
  (k) => {
    if (k) profil.yukle()
    else profil.sifirla()
  },
  { immediate: true }
)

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
  { to: '/hesap/bilgilerim', ad: 'BİLGİLERİM', rozet: 'HESABINI DOĞRULA' }
]

async function cikis() {
  await kullanici.cikisYap()
  await navigateTo('/')
}
</script>

<template>
  <p v-if="!kullanici.hazir || !kullanici.kullanici" class="yukleniyor">Yükleniyor...</p>

  <div v-else class="kabuk">
    <aside class="sol">
      <h1>
        <IkonNokta :boyut="26" />
        MERHABA, {{ ad }}!
      </h1>

      <nav>
        <NuxtLink v-for="m in menu" :key="m.to" :to="m.to" :class="{ aktif: route.path === m.to }">
          {{ m.ad }}
          <span v-if="m.rozet" class="rozet">{{ m.rozet }}</span>
        </NuxtLink>

        <button type="button" class="cikis" @click="cikis">OTURUMU KAPAT</button>
      </nav>
    </aside>

    <section class="sag">
      <NuxtPage />
    </section>
  </div>
</template>

<style scoped>
.yukleniyor {
  padding: 64px 24px;
  font-size: 13px;
  color: #777;
}

.kabuk {
  display: grid;
  grid-template-columns: 390px minmax(0, 1fr);
  gap: 20px;
  width: min(1320px, calc(100% - 64px));
  margin: 0 auto;
  padding: 36px 0 96px;
}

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

.rozet {
  display: inline-block;
  margin-left: 8px;
  padding: 1px 4px;
  border: 1px solid #a8741a;
  font-size: 8px;
  font-weight: 700;
  color: #a8741a;
  vertical-align: middle;
}

.cikis {
  margin-top: 18px;
}

.sag {
  min-width: 0;
  max-width: 990px;
}
</style>