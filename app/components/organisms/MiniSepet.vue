<script setup lang="ts">
import type { SepetKalemi } from '~/types/sepet'

// Mini sepet: header'daki sepet simgesinden sağdan açılan panel. Sepet store'unun mevcut
// eylemlerini kullanır. Sepet yalnızca tarayıcıda dolar (kalıcı depo), bu yüzden içerik
// `useIstemciHazir` sonrası çizilir; sunucu ve ilk istemci çizimi aynı kalır.
const arayuz = useArayuzStore()
const sepet = useSepetStore()
const route = useRoute()
const istemciHazir = useIstemciHazir()

const kutu = ref<HTMLElement | null>(null)
const baslikId = useId()
const acik = computed(() => arayuz.miniSepet)

const liste = computed(() => (istemciHazir.value ? sepet.liste : []))
const adet = computed(() => (istemciHazir.value ? sepet.toplamAdet : 0))
const toplam = computed(() => (istemciHazir.value ? sepet.toplamFiyat : 0))

function kapat() {
  arayuz.miniSepetKapat()
}

// Adet 1'deyken − ürünü siler; sepet sayfasındaki gibi GERİ AL için kopyasını saklar
function sil(k: SepetKalemi) {
  const kopya = JSON.parse(JSON.stringify(k)) as SepetKalemi
  sepet.sil(k.anahtar)
  arayuz.silindiGoster({ tur: 'sepet', gorsel: kopya.urun.gorsel, kalem: kopya })
}

function azalt(k: SepetKalemi) {
  if (k.adet > 1) sepet.azalt(k.anahtar)
  else sil(k)
}

watch(() => route.fullPath, kapat)

const { tusBasildi } = useDialogOdak(kutu, () => acik.value)
useEscKapat(kapat, () => acik.value)
</script>

<template>
  <Transition name="minisepet">
    <BaseOverlay v-if="acik" @click.self="kapat">
      <aside
        ref="kutu"
        class="panel"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="baslikId"
        @keydown="tusBasildi"
      >
        <BaseButton variant="ikon" class="kapat" aria-label="Kapat" @click="kapat">
          <BaseIcon ad="kapat" :kalinlik="2.2" />
        </BaseButton>

        <h2 :id="baslikId">SEPET ({{ adet }})</h2>

        <p v-if="liste.length === 0" class="bos">Sepetin boş.</p>

        <ul v-else class="liste">
          <li v-for="k in liste" :key="k.anahtar" class="kalem">
            <NuxtLink :to="`/urun/${k.urun.id}`" class="gorsel-link" @click="kapat">
              <BaseImage :src="k.urun.gorsel" :alt="k.urun.ad" zemin class="gorsel" />
            </NuxtLink>

            <div class="bilgi">
              <p class="ad">{{ k.urun.ad.toLocaleUpperCase('tr') }}</p>
              <p class="alt">BEDEN {{ k.beden.toLocaleUpperCase('tr') }} · {{ k.renk.toLocaleUpperCase('tr') }}</p>

              <div class="adet">
                <button type="button" aria-label="Adedi azalt" @click="azalt(k)">−</button>
                <span aria-live="polite">{{ k.adet }}</span>
                <button type="button" aria-label="Adedi artır" @click="sepet.artir(k.anahtar)">+</button>
              </div>

              <BasePrice :deger="k.urun.fiyat * k.adet" etiket="p" />
            </div>

            <BaseButton variant="ikon" class="sil" :aria-label="`${k.urun.ad} ürününü sepetten sil`" @click="sil(k)">
              <BaseIcon ad="kapat" :boyut="14" :kalinlik="2" />
            </BaseButton>
          </li>
        </ul>

        <div class="alt-alan">
          <div v-if="liste.length" class="toplam">
            <span>TOPLAM</span>
            <BasePrice :deger="toplam" />
          </div>

          <NuxtLink v-if="liste.length" to="/odeme" class="siyah">ÖDEMEYE GEÇ</NuxtLink>
          <NuxtLink to="/sepet" class="beyaz">SEPETİ GÖR</NuxtLink>
        </div>
      </aside>
    </BaseOverlay>
  </Transition>
</template>

<style scoped>
.panel {
  position: relative;
  display: flex;
  flex-direction: column;
  width: min(100%, 450px);
  height: 100%;
  padding: 48px var(--bosluk-m) var(--bosluk-l);
  background: var(--renk-zemin);
}

.kapat {
  position: absolute;
  top: var(--bosluk-12);
  right: var(--bosluk-14);
}

h2 {
  margin: 0 0 var(--bosluk-m);
  font-size: var(--yazi-kucuk);
  font-weight: 700;
  letter-spacing: 0.3px;
}

.bos {
  margin: var(--bosluk-l) 0;
  font-size: var(--yazi-normal);
}

.liste {
  flex: 1;
  margin: 0;
  padding: 0;
  overflow-y: auto;
  list-style: none;
}

.kalem {
  position: relative;
  display: flex;
  gap: var(--bosluk-m);
  padding: var(--bosluk-m) 0;
  border-bottom: 1px solid var(--renk-kenar);
}

.gorsel-link {
  flex: 0 0 90px;
}

.gorsel {
  display: block;
  width: 90px;
  aspect-ratio: 4 / 5;
}

.bilgi {
  flex: 1;
  min-width: 0;
  padding-right: var(--bosluk-l);
}

.bilgi p {
  margin: 0 0 var(--bosluk-4);
  font-size: var(--yazi-kucuk);
  font-weight: 700;
  line-height: 1.4;
}

.bilgi .alt {
  font-weight: 400;
  color: var(--renk-soluk);
}

.adet {
  display: inline-flex;
  align-items: center;
  margin: var(--bosluk-s) 0;
  border: 1px solid var(--renk-kenar-koyu);
}

.adet button {
  width: 32px;
  height: 32px;
  border: none;
  background: none;
  font-size: var(--yazi-16);
  cursor: pointer;
}

.adet span {
  min-width: 28px;
  text-align: center;
  font-size: var(--yazi-kucuk);
  font-weight: 700;
}

.sil {
  position: absolute;
  top: var(--bosluk-m);
  right: 0;
}

.alt-alan {
  padding-top: var(--bosluk-m);
}

.toplam {
  display: flex;
  justify-content: space-between;
  margin-bottom: var(--bosluk-12);
  font-size: var(--yazi-kucuk);
  font-weight: 700;
}

.siyah,
.beyaz {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  margin-top: var(--bosluk-s);
  font-size: var(--yazi-kucuk);
  font-weight: 700;
  letter-spacing: 0.3px;
  text-decoration: none;
}

.siyah {
  background: var(--renk-ana);
  color: var(--renk-zemin);
}

.beyaz {
  border: 1px solid var(--renk-ana);
  background: var(--renk-zemin);
  color: var(--renk-ana);
}

.minisepet-enter-active,
.minisepet-leave-active {
  transition: opacity 0.25s;
}

.minisepet-enter-active .panel,
.minisepet-leave-active .panel {
  transition: transform 0.25s;
}

.minisepet-enter-from,
.minisepet-leave-to {
  opacity: 0;
}

.minisepet-enter-from .panel,
.minisepet-leave-to .panel {
  transform: translateX(40px);
}

@media (max-width: 1023px) {
  .kapat {
    top: 0;
    right: var(--bosluk-s);
    width: 44px;
    height: 44px;
  }

  .adet button {
    width: 44px;
    height: 44px;
  }

  .bilgi {
    padding-right: var(--bosluk-xl);
    overflow-wrap: anywhere;
  }

  .sil {
    right: calc(var(--bosluk-s) * -1);
    width: 44px;
    height: 44px;
  }

  .siyah,
  .beyaz {
    flex: 0 0 auto;
    height: 44px;
  }
}
</style>
