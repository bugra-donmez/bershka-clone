<script setup lang="ts">
import type { SepetKalemi } from '~/types/sepet'
import { UCRETSIZ_KARGO_SINIRI } from '~/utils/teslimat'

const sepet = useSepetStore()
const arayuz = useArayuzStore()
const kullanici = useKullaniciStore()

const { data: urunler } = await useUrunler()

const kodAcik = ref(false)
const kod = ref('')
const kodHata = ref('')

const eksik = computed(() => Math.max(0, UCRETSIZ_KARGO_SINIRI - sepet.toplamFiyat))

const oneriler = computed(() => {
  const ilk = sepet.liste[0]?.urun ?? null
  return oneriSec(urunler.value ?? [], ilk, sepet.liste.map(k => k.urun.model))
})

function azalt(k: SepetKalemi) {
  if (k.adet > 1) {
    sepet.azalt(k.anahtar)
    return
  }

  // Adet 1'deyken − ürünü siler, GERİ AL için kopyasını saklarız
  const kopya = JSON.parse(JSON.stringify(k)) as SepetKalemi
  sepet.sil(k.anahtar)
  arayuz.silindiGoster({ tur: 'sepet', gorsel: kopya.urun.gorsel, kalem: kopya })
}

async function isleme() {
  if (kullanici.kullanici) await navigateTo('/odeme')
  else arayuz.hesapAc()
}

function kodUygula() {
  kodHata.value = kod.value.trim() ? 'Bu kampanya kodu geçerli değil.' : 'Bir kampanya kodu gir.'
}

useSayfaSeo({
  baslik: 'Sepetim',
  aciklama: 'Sepetindeki ürünleri gözden geçir ve ödemeye geç.'
})
</script>

<template>
  <div>
    <CartTabs />

    <div v-if="!sepet.hazir" class="yukleniyor">
      <BaseSpinner />
    </div>

    <!-- Boş sepet -->
    <template v-else-if="sepet.liste.length === 0">
      <section class="bos">
        <div class="kalp" aria-hidden="true">💔</div>
        <h1>SEPETİN BOŞ</h1>
        <p>Henüz bir şey eklemedin. Seveceğin parçalara göz at.</p>
        <NuxtLink to="/" class="kesfet">GÖZ AT</NuxtLink>
      </section>

      <RecommendStrip baslik="SANA GÖRE OLABİLİR" :urunler="oneriler" />
    </template>

    <!-- Dolu sepet -->
    <template v-else>
      <div class="duzen">
        <div class="kalemler">
          <article v-for="k in sepet.liste" :key="k.anahtar" class="kalem">
            <NuxtLink :to="`/urun/${k.urun.id}`" class="resim">
              <BaseImage :src="k.urun.gorsel" :alt="k.urun.ad" blok zemin />
            </NuxtLink>

            <NuxtLink :to="`/urun/${k.urun.id}`" class="ad">{{ k.urun.ad.toLocaleUpperCase('tr') }}</NuxtLink>
            <BasePrice :deger="k.urun.fiyat" etiket="p" boyut="orta" :indirim="!!k.urun.eskiFiyat" class="fiyat" />
            <p class="secenek">
              <span>{{ k.beden }}</span>
              {{ k.renk.toLocaleUpperCase('tr') }}
            </p>

            <div class="adet">
              <button type="button" aria-label="Azalt" @click="azalt(k)">−</button>
              <span>{{ k.adet }}</span>
              <button type="button" aria-label="Artır" @click="sepet.artir(k.anahtar)">+</button>
            </div>
          </article>
        </div>

        <aside class="yan">
          <div class="kutu">
            <p class="kargo-bilgi">
              {{
                eksik > 0
                  ? `${fiyatYaz(eksik)} daha ekle, standart kargo bizden olsun.`
                  : 'Standart kargon ücretsiz.'
              }}
            </p>

            <SummaryRow variant="sepet" etiket="TOPLAM" not="(KDV dahil)" :deger="fiyatYaz(sepet.toplamFiyat)" />

            <button type="button" class="yesil" @click="isleme">
              SİPARİŞİ İŞLEME AL ({{ sepet.toplamAdet }})
            </button>
          </div>

          <div class="kutu kod">
            <button type="button" class="kod-satir" @click="kodAcik = !kodAcik">
              <span>KAMPANYA KODU</span>
              <span class="kare" :class="{ dolu: kodAcik }" />
            </button>

            <div v-if="kodAcik" class="kod-alan">
              <BaseInput v-model="kod" variant="kod" placeholder="KODU GİR" @keyup.enter="kodUygula" />
              <button type="button" @click="kodUygula">UYGULA</button>
              <BaseError v-if="kodHata" boyut="11" class="kod-hata">{{ kodHata }}</BaseError>
            </div>
          </div>
        </aside>
      </div>

      <RecommendStrip baslik="SEPETİNE YAKIŞABİLİR" :urunler="oneriler" />
    </template>
  </div>
</template>

<style scoped>
.yukleniyor {
  display: flex;
  justify-content: center;
  padding: 64px 20px;
  color: var(--renk-soluk);
}

.bos {
  padding: 96px 20px 40px;
  text-align: center;
}

.kalp {
  font-size: 40px;
  line-height: 1;
}

.bos h1 {
  margin: 8px 0 10px;
  font-size: 18px;
  font-weight: 700;
}

.bos p {
  max-width: 320px;
  margin: 0 auto 24px;
  font-size: 13px;
  line-height: 1.5;
}

.kesfet {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 110px;
  height: 60px;
  background: #000;
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.3px;
  text-decoration: none;
}

.duzen {
  display: grid;
  grid-template-columns: 1fr 385px;
  gap: 32px;
  padding: 30px 16px 0 5px;
}

.kalemler {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 363px));
  gap: 40px 16px;
  align-content: start;
}

.kalem {
  padding-left: 15px;
}

.resim {
  display: block;
}

.resim img {
  width: 100%;
  aspect-ratio: 2 / 3;
}

.kalem p {
  margin: 0;
}

.ad {
  display: block;
  margin-top: 14px;
  font-size: 13px;
  font-weight: 700;
  color: #000;
  text-decoration: none;
}

.fiyat {
  display: inline-block;
  margin-top: 8px !important;
}

.secenek {
  margin-top: 10px !important;
  font-size: 14px;
  color: #777;
}

.secenek span {
  margin-right: 10px;
}

.adet {
  display: inline-flex;
  align-items: center;
  width: 100px;
  height: 42px;
  margin-top: 14px;
  border: 1px solid #000;
}

.adet button {
  flex: 0 0 34px;
  height: 100%;
  padding: 0;
  border: none;
  background: none;
  font-size: 18px;
  line-height: 1;
  color: #000;
  cursor: pointer;
}

.adet span {
  flex: 1;
  font-size: 13px;
  text-align: center;
}

.yan {
  align-self: start;
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.kutu {
  border: 1px solid var(--renk-kenar);
  padding: 20px;
}

.kargo-bilgi {
  margin: 0 0 22px;
  padding: 18px 20px;
  background: #f1f4f8;
  font-size: 12px;
  line-height: 1.5;
}

.yesil {
  width: 100%;
  height: 60px;
  border: none;
  background: var(--renk-yesil);
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.3px;
  cursor: pointer;
}

.kod {
  padding: 0;
}

.kod-satir {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 64px;
  padding: 0 20px;
  border: none;
  background: none;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.3px;
  color: #000;
  cursor: pointer;
}

.kare {
  width: 20px;
  height: 20px;
  border: 1px solid #000;
}

.kare.dolu {
  background: #000;
  box-shadow: inset 0 0 0 3px #fff;
}

.kod-alan {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding: 0 20px 20px;
}

.kod-alan button {
  width: 96px;
  border: none;
  background: #000;
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.kod-hata {
  flex-basis: 100%;
  margin: 0;
}

/* ---- Masaüstü ölçüleri ---- */
@media (min-width: 1024px) {
  .bos {
    padding: 82px var(--bosluk-l) 0;
  }

  .kalp {
    display: none;
  }

  .bos h1 {
    margin: 0 0 var(--bosluk-10);
    font-size: var(--yazi-buyuk);
  }

  .bos p {
    max-width: 270px;
    font-size: var(--yazi-normal);
    line-height: 20px;
  }

  .kesfet {
    width: auto;
    min-width: 88px;
    height: 48px;
    padding: 0 var(--bosluk-m);
    font-size: var(--yazi-normal);
  }

  .duzen {
    grid-template-columns: minmax(0, 1fr) 345px;
    padding: 25px var(--bosluk-10) 0 var(--bosluk-2);
  }

  /* Öneri başlığı dolu sepette içeriğe daha yakın */
  .duzen + :deep(.serit h2) {
    margin-top: var(--bosluk-l);
  }

  .kalemler {
    grid-template-columns: repeat(auto-fill, minmax(260px, 377px));
  }

  .kalem {
    padding-left: 0;
  }

  .resim img {
    background: var(--renk-serit-zemin);
  }

  .kalem .ad,
  .kalem .fiyat,
  .kalem .secenek,
  .kalem .adet {
    margin-left: var(--bosluk-12);
  }

  .ad {
    margin-top: var(--bosluk-10);
    font-size: var(--yazi-normal);
  }

  .kalem .fiyat {
    font-size: var(--yazi-normal);
  }

  .secenek {
    font-size: var(--yazi-normal);
    color: var(--renk-soluk);
  }

  .adet {
    width: 80px;
    height: 34px;
    border-color: var(--renk-kenar-orta);
  }

  .adet button {
    flex-basis: 28px;
    font-size: var(--yazi-16);
  }

  .yan {
    gap: var(--bosluk-xl);
  }

  .kutu {
    padding: var(--bosluk-m);
  }

  .kargo-bilgi {
    margin-bottom: var(--bosluk-18);
    padding: var(--bosluk-m);
    background: var(--renk-bilgi-zemin);
  }

  .kutu :deep(.summary-row--sepet),
  .kutu :deep(.summary-row--sepet b) {
    font-size: var(--yazi-16);
  }

  .yesil {
    height: 48px;
    background: var(--renk-onay);
    font-size: var(--yazi-normal);
  }

  .kod {
    padding: 0;
  }

  .kod-satir {
    height: 56px;
    padding: 0 var(--bosluk-m);
  }

  .kare {
    width: var(--kutu-16);
    height: var(--kutu-16);
  }
}

/* Küçük ekran: ürünler yatay kart (solda görsel), özet altta tam genişlik */
@media (max-width: 1023px) {
  .duzen {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--bosluk-l);
    padding: var(--bosluk-m) var(--bosluk-m) 0;
  }

  .kalemler {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--bosluk-l);
  }

  .kalem {
    display: grid;
    grid-template-columns: 112px minmax(0, 1fr);
    grid-template-rows: repeat(3, auto) 1fr;
    column-gap: var(--bosluk-12);
    padding-left: 0;
  }

  .resim {
    grid-row: 1 / span 4;
    align-self: start;
  }

  .ad {
    margin-top: 0;
    overflow-wrap: anywhere;
  }

  .fiyat {
    justify-self: start;
  }

  /* − (adet 1 iken siler) ve + düğmeleri 44x44 */
  .adet {
    justify-self: start;
    align-self: end;
    width: 136px;
    height: 46px;
  }

  .adet button {
    flex-basis: 44px;
  }

  .kesfet {
    width: 100%;
    max-width: 320px;
  }

  .kod-alan button {
    min-height: 44px;
  }

  .kod-alan .base-input {
    min-width: 0;
    height: 44px;
  }
}
</style>