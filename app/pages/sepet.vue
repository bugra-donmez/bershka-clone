<script setup lang="ts">
import type { Urun } from '~/types/urun'
import type { SepetKalemi } from '~/stores/sepet'
import { UCRETSIZ_KARGO_SINIRI } from '~/utils/teslimat'

const sepet = useSepetStore()
const arayuz = useArayuzStore()
const kullanici = useKullaniciStore()

const { data: urunler } = await useFetch<Urun[]>('/api/urunler')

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
</script>

<template>
  <div>
    <CartTabs />

    <p v-if="!sepet.hazir" class="yukleniyor">Yükleniyor...</p>

    <!-- Boş sepet -->
    <template v-else-if="sepet.liste.length === 0">
      <section class="bos">
        <div class="kalp" aria-hidden="true">💔</div>
        <h1>SEPET BOŞ</h1>
        <p>Sepetinde henüz ürün yok. Sana uygun olanların tümünü keşfet</p>
        <NuxtLink to="/" class="kesfet">KEŞFET</NuxtLink>
      </section>

      <RecommendStrip baslik="İLGİNİ ÇEKEBİLİR" :urunler="oneriler" />
    </template>

    <!-- Dolu sepet -->
    <template v-else>
      <div class="duzen">
        <div class="kalemler">
          <article v-for="k in sepet.liste" :key="k.anahtar" class="kalem">
            <NuxtLink :to="`/urun/${k.urun.id}`" class="resim">
              <img :src="k.urun.gorsel" :alt="k.urun.ad" />
            </NuxtLink>

            <NuxtLink :to="`/urun/${k.urun.id}`" class="ad">{{ k.urun.ad.toLocaleUpperCase('tr') }}</NuxtLink>
            <p class="fiyat" :class="{ indirim: k.urun.eskiFiyat }">{{ fiyatYaz(k.urun.fiyat) }}</p>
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
                  ? `Ücretsiz standart gönderi hakkı elde etmek için ${fiyatYaz(eksik)} eksik`
                  : 'Ücretsiz standart gönderi hakkı kazandın.'
              }}
            </p>

            <div class="toplam">
              <span>TOPLAM <small>(KDV dahil)</small></span>
              <b>{{ fiyatYaz(sepet.toplamFiyat) }}</b>
            </div>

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
              <input v-model="kod" type="text" placeholder="KODU GİR" @keyup.enter="kodUygula" />
              <button type="button" @click="kodUygula">UYGULA</button>
              <p v-if="kodHata" class="kod-hata">{{ kodHata }}</p>
            </div>
          </div>
        </aside>
      </div>

      <RecommendStrip baslik="BUNLARI BEĞENEBİLİRSİN" :urunler="oneriler" />
    </template>
  </div>
</template>

<style scoped>
.yukleniyor {
  padding: 64px 20px;
  font-size: 13px;
  color: #777;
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
  object-fit: cover;
  display: block;
  background: var(--renk-gorsel-zemin);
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
  font-size: 13px;
  font-weight: 700;
}

.fiyat.indirim {
  padding: 1px 3px;
  background: #d62828;
  color: #fff;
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

.toplam {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 22px;
  font-size: 15px;
}

.toplam > span {
  font-weight: 700;
}

.toplam small {
  font-size: 12px;
  font-weight: 400;
  color: #777;
}

.toplam b {
  font-size: 18px;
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

.kod-alan input {
  flex: 1;
  height: 42px;
  padding: 0 12px;
  border: 1px solid #999;
  font-size: 12px;
  letter-spacing: 0.3px;
}

.kod-alan input:focus {
  outline: none;
  border-color: #000;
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
  font-size: 11px;
  color: var(--renk-hata);
}
</style>