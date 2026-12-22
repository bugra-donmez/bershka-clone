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

// Giriş durumu ve sepet adedi tarayıcıda kalıcı depodan gelir; sunucuyla aynı çizim için
// mount olana kadar varsayılan (giriş yok, adet 0) gösterilir
const istemciHazir = useIstemciHazir()
const girisli = computed(() => istemciHazir.value && !!kullanici.kullanici)
const sepetAdedi = computed(() => (istemciHazir.value ? sepet.toplamAdet : 0))

const gorunenAd = computed(() => {
  const k = istemciHazir.value ? kullanici.kullanici : null
  const kaynak = k?.ad || k?.email?.split('@')[0] || ''
  return (kaynak.split(' ')[0] ?? '').toLocaleUpperCase('tr')
})
</script>

<template>
  <header class="header">
    <button
      type="button"
      class="hamburger"
      aria-label="Menüyü aç"
      aria-haspopup="dialog"
      aria-controls="mobil-menu"
      :aria-expanded="arayuz.mobilMenuAcik"
      @click="arayuz.mobilMenuAc()"
    >
      <BaseIcon ad="menu" :boyut="24" />
    </button>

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

    <SearchTrigger
      v-if="!arayuz.menuPaneli"
      class="arama"
      aria-label="Burada ara"
      @click="arayuz.aramaAc()"
    />

    <div class="sag">
      <AccountLink class="oge hesap" :girisli="girisli" :ad="gorunenAd" @giris="arayuz.hesapAc()" />

      <NuxtLink to="/favoriler" class="oge favori" aria-label="Favoriler">
        <BaseIcon ad="favori" :boyut="24" :kalinlik="1.8" />
      </NuxtLink>

      <CartLink class="oge" :adet="sepetAdedi" :acik="arayuz.miniSepet" @ac="arayuz.miniSepetAc()" />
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
  color: var(--renk-menu-pasif);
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

/* Hamburger ve favori simgesi yalnızca küçük ekranda görünür */
.hamburger,
.favori {
  display: none;
}

/* ---- Masaüstü ölçüleri (1848px'te tam değer, 1024px'e doğru orantılı daralır) ---- */
@media (min-width: 1024px) {
  .header {
    padding: 0 clamp(16px, 2.05vw, 38px);
    border-bottom-color: var(--renk-ana);
  }

  .logo {
    margin-right: clamp(24px, 3.1vw, 57px);
    font-size: clamp(26px, 1.85vw, 34px);
  }

  .menu {
    gap: clamp(16px, 1.65vw, 30px);
  }

  .menu button {
    font-size: var(--yazi-normal);
    font-weight: 700;
  }

  .arama {
    gap: var(--bosluk-18);
    width: clamp(150px, 13.6vw, 250px);
    margin-left: clamp(24px, 3vw, 55px);
    padding: 0 var(--bosluk-18);
    font-size: var(--yazi-normal);
    font-weight: 400;
  }

  .sag {
    gap: 30px;
  }

  .oge {
    gap: var(--bosluk-12);
    font-size: var(--yazi-normal);
  }
}

/* ---- Mobil + tablet (hamburger menü) ---- */
@media (max-width: 1023px) {
  .header {
    padding: 0 var(--bosluk-s);
  }

  .hamburger {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 44px;
    width: 44px;
    height: 44px;
    padding: 0;
    border: none;
    background: none;
    color: var(--renk-ana);
    cursor: pointer;
  }

  .logo {
    margin-right: auto;
    font-size: 22px;
  }

  .menu,
  .hesap {
    display: none;
  }

  /* Arama yalnızca simge; metin ekran okuyucu için aria-label'da */
  .arama {
    justify-content: center;
    width: 44px;
    height: 44px;
    margin-left: 0;
    padding: 0;
    border: none;
  }

  .arama :deep(span) {
    display: none;
  }

  .sag {
    gap: 0;
    margin-left: 0;
  }

  /* Sepet düğmesinde yazı gizlenir, simge ve adet kalır */
  .oge {
    justify-content: center;
    min-width: 44px;
    height: 44px;
    gap: 0;
    font-size: 0;
  }

  .favori {
    display: inline-flex;
  }
}
</style>