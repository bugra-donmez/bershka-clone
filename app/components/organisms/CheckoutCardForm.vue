<script setup lang="ts">
import type { OdemeTuru } from '~/stores/odeme'
import { kartNoBicimle, markaBul, rakamlar, sktBicimle, sktGecerliMi } from '~/utils/kart'

const odeme = useOdemeStore()
const { toplam } = useOdemeToplam()

const tur = computed(() => odeme.odemeTuru as OdemeTuru)
const baslik = computed(
  () =>
    ({ kart: 'BANKA/KREDİ KARTI', giftcard: 'GİFTCARD', incard: 'IN CARD', troy: 'TROY' })[tur.value] ?? ''
)

// Kart numarası ve CVV sadece bu bileşenin içinde durur, hiçbir yere kaydedilmez
const kartNo = ref('')
const skt = ref('')
const cvv = ref('')
const sahibi = ref('')
const taksit = ref<'' | 'tek' | '3'>('')
const metin = ref('')
const sart = ref(false)
const hatalar = reactive<Record<string, string>>({})
const captchaRef = ref<{ dogrula: (g: string) => boolean } | null>(null)

const kartFormu = computed(() => tur.value === 'kart' || tur.value === 'troy')

const taksitSecenekleri = computed(() => [
  { deger: 'tek', ad: 'Tek Çekim Ödeme' },
  { deger: '3', ad: `3 Taksit (3 x ${fiyatYaz(toplam.value / 3)})` }
])

function dogrula() {
  Object.keys(hatalar).forEach(k => delete hatalar[k])

  if (rakamlar(kartNo.value).length !== 16) hatalar.kartNo = 'Kart numarası 16 haneli olmalı.'
  if (cvv.value.length !== 3) hatalar.cvv = 'CVV 3 haneli olmalı.'

  if (kartFormu.value) {
    if (!sktGecerliMi(skt.value)) hatalar.skt = 'Geçerli bir tarih gir (AA/YY).'
    if (!sahibi.value.trim()) hatalar.sahibi = 'Kart sahibinin adını yaz.'
    if (!taksit.value) hatalar.taksit = 'Ödeme yöntemini seç.'
  } else {
    if (!captchaRef.value?.dogrula(metin.value)) hatalar.metin = 'Resimdeki metni doğru gir.'
    if (tur.value === 'giftcard' && !sart.value) hatalar.sart = 'Şartları ve Koşulları kabul etmelisin.'
  }

  return Object.keys(hatalar).length === 0
}

function devam() {
  if (!dogrula()) return

  const no = rakamlar(kartNo.value)
  const marka =
    tur.value === 'kart' ? markaBul(no) : tur.value === 'troy' ? 'TROY' : tur.value === 'giftcard' ? 'GIFTCARD' : 'IN CARD'

  // Sadece marka ve son 4 hane geçici olarak tutulur
  odeme.kartBilgisi = { tur: tur.value, marka, son4: no.slice(-4) }
  odeme.taksit = kartFormu.value ? taksit.value : 'tek'

  kartNo.value = ''
  cvv.value = ''
  odeme.adim = 'ozet'
}
</script>

<template>
  <form novalidate class="ck-adim" @submit.prevent="devam">
    <h1 class="ck-baslik">{{ baslik }}</h1>

    <div class="form">
      <div :class="kartFormu ? 'uc' : 'iki-kart'">
        <FormAlan
          v-model="kartNo"
          etiket="KART NUMARASI"
          mod="numeric"
          :azami="19"
          :bicim="kartNoBicimle"
          sayac
          :hata="hatalar.kartNo"
        >
          <template #ikon>
            <svg width="18" height="14" viewBox="0 0 24 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <rect x="1" y="2" width="22" height="14" />
              <path d="M1 7h22" stroke-width="3" />
            </svg>
          </template>
        </FormAlan>

        <FormAlan
          v-if="kartFormu"
          v-model="skt"
          etiket="SON GEÇERLİLİK"
          mod="numeric"
          :azami="5"
          :bicim="sktBicimle"
          :hata="hatalar.skt"
        />

        <FormAlan v-model="cvv" etiket="CVV" mod="numeric" :azami="3" :bicim="rakamlar" sayac :hata="hatalar.cvv" />
      </div>

      <div v-if="kartFormu" class="iki">
        <FormAlan v-model="sahibi" etiket="KART SAHİBİ" :hata="hatalar.sahibi" />
        <FormSecim v-model="taksit" etiket="ÖDEME YÖNTEMİ" :secenekler="taksitSecenekleri" :hata="hatalar.taksit" />
      </div>

      <template v-else>
        <div class="captcha-satir">
          <FormAlan v-model="metin" etiket="RESİMDEKİ METİN" :hata="hatalar.metin" />
          <CaptchaKutu ref="captchaRef" />
        </div>

        <label v-if="tur === 'giftcard'" class="sart">
          <input v-model="sart" type="checkbox" />
          <span>Kabul et <a href="#" @click.prevent>Şartları ve Koşullar</a></span>
        </label>
        <p v-if="hatalar.sart" class="hata">{{ hatalar.sart }}</p>
      </template>

      <p class="uyari">Bu bir ders projesidir, gerçek kart bilgisi girme.</p>
    </div>

    <div class="ck-alt">
      <BaseButton variant="metin" @click="odeme.adim = 'odeme'">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M20 12H4M10 6l-6 6 6 6" />
        </svg>
        ÖDEME YÖNTEMİNE DÖN
      </BaseButton>
      <BaseButton type="submit" variant="devam" class="ck-sag">{{ kartFormu ? 'SİPARİŞE GÖZ AT' : 'KARTI ONAYLA' }}</BaseButton>
    </div>
  </form>
</template>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.uc {
  display: grid;
  grid-template-columns: 1.4fr 0.8fr 0.8fr;
  gap: 14px;
}

.iki-kart {
  display: grid;
  grid-template-columns: 1.4fr 0.8fr;
  gap: 14px;
}

.iki {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.captcha-satir {
  display: grid;
  grid-template-columns: 224px 1fr;
  gap: 12px;
  align-items: start;
}

.sart {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 11px;
  cursor: pointer;
}

.sart input {
  width: 16px;
  height: 16px;
  accent-color: #000;
}

.sart a {
  color: #000;
}

.hata {
  margin: -8px 0 0;
  font-size: 11px;
  color: var(--renk-hata);
}

.uyari {
  margin: 4px 0 0;
  font-size: 10px;
  color: #777;
}
</style>