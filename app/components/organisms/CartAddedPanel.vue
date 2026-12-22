<script setup lang="ts">
const arayuz = useArayuzStore()
const sepet = useSepetStore()
const kullanici = useKullaniciStore()
const route = useRoute()

const katalog = useKatalogStore()
const urunler = computed(() => katalog.urunler)
// Sayfa ürünleri zaten yüklediyse istek atmaz; hata olursa öneri şeridi boş kalır
onMounted(() => { katalog.tumunuGetir().catch(() => {}) })

const onerilenler = computed(() => {
  const e = arayuz.eklenen?.urun
  if (!e) return []

  const digerleri = (urunler.value ?? []).filter(u => u.id !== e.id)
  const benzer = digerleri.filter(
    u => u.cinsiyet === e.cinsiyet || u.cinsiyet === 'unisex' || e.cinsiyet === 'unisex'
  )
  return (benzer.length >= 3 ? benzer : digerleri).slice(0, 6)
})

watch(() => route.fullPath, () => arayuz.sepetPaneliKapat())

async function isleme() {
  arayuz.sepetPaneliKapat()
  if (kullanici.kullanici) {
    await navigateTo('/odeme')
  } else {
    arayuz.hesapAc()
  }
}

useEscKapat(() => arayuz.sepetPaneliKapat())
</script>

<template>
  <Transition name="sepetpanel">
    <BaseOverlay v-if="arayuz.sepetPaneli && arayuz.eklenen" @click.self="arayuz.sepetPaneliKapat()">
      <aside class="panel" role="dialog" aria-label="Ürün eklendi">
        <BaseButton variant="ikon" class="kapat" aria-label="Kapat" @click="arayuz.sepetPaneliKapat()">
          <BaseIcon ad="kapat" :kalinlik="2.2" />
        </BaseButton>

        <h2>ÜRÜN EKLENDİ</h2>

        <div class="urun">
          <BaseImage :src="arayuz.eklenen.urun.gorsel" :alt="arayuz.eklenen.urun.ad" zemin />
          <div class="bilgi">
            <p class="ad">{{ arayuz.eklenen.urun.ad.toLocaleUpperCase('tr') }}</p>
            <BasePrice :deger="arayuz.eklenen.urun.fiyat" etiket="p" />
            <p class="beden">BEDEN {{ arayuz.eklenen.beden.toLocaleUpperCase('tr') }}</p>
          </div>
        </div>

        <button type="button" class="siyah" @click="isleme">SİPARİŞİ İŞLEME AL</button>
        <NuxtLink to="/sepet" class="beyaz" @click="arayuz.sepetPaneliKapat()">
          SEPETİ GÖR ({{ sepet.toplamAdet }})
        </NuxtLink>

        <h3>BEĞENEBİLECEĞİN DİĞER ÜRÜNLER</h3>
        <div class="grid">
          <NuxtLink v-for="u in onerilenler" :key="u.id" :to="`/urun/${u.id}`" class="oneri">
            <BaseImage :src="u.gorsel" :alt="u.ad" blok zemin />
          </NuxtLink>
        </div>
      </aside>
    </BaseOverlay>
  </Transition>
</template>

<style scoped>
.panel {
  position: relative;
  width: min(100%, 450px);
  height: 100%;
  overflow-y: auto;
  padding: 48px 16px 32px;
  background: #fff;
}

.kapat {
  position: absolute;
  top: 12px;
  right: 14px;
}

h2 {
  margin: 0 0 20px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.3px;
}

.urun {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
}

.urun img {
  flex: 0 0 120px;
  width: 120px;
  aspect-ratio: 4 / 5;
}

.bilgi p {
  margin: 0 0 4px;
  font-size: 12px;
  font-weight: 700;
  line-height: 1.4;
}

.bilgi .beden {
  margin-top: 8px;
  color: #777;
}

.siyah,
.beyaz {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.3px;
  text-decoration: none;
}

.siyah {
  background: #000;
  color: #fff;
  width: 100%;
  border: none;
  cursor: pointer;
}

.beyaz {
  margin-top: 8px;
  border: 1px solid #000;
  background: #fff;
  color: #000;
}

h3 {
  margin: 40px 0 16px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.3px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1px;
}

.oneri img {
  width: 100%;
  aspect-ratio: 1 / 1.2;
}

.sepetpanel-enter-active,
.sepetpanel-leave-active {
  transition: opacity 0.25s;
}

.sepetpanel-enter-active .panel,
.sepetpanel-leave-active .panel {
  transition: transform 0.25s;
}

.sepetpanel-enter-from,
.sepetpanel-leave-to {
  opacity: 0;
}

.sepetpanel-enter-from .panel,
.sepetpanel-leave-to .panel {
  transform: translateX(40px);
}

@media (max-width: 1023px) {
  .kapat {
    top: 0;
    right: var(--bosluk-s);
    width: 44px;
    height: 44px;
  }

  .bilgi {
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .siyah,
  .beyaz {
    height: 44px;
  }
}
</style>