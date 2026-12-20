<script setup lang="ts">
import type { KayitliAdres } from '~/stores/adres'
import { rakamlar } from '~/utils/kart'
import { SEHIRLER } from '~/utils/sehirler'

const odeme = useOdemeStore()
const adresStore = useAdresStore()
const kullanici = useKullaniciStore()

const formAcik = ref(false)
const kaydediliyor = ref(false)
const genelHata = ref('')

const telKodlari = ['+90', '+49', '+44', '+33', '+1'].map(k => ({ deger: k, ad: k }))
const sehirler = SEHIRLER.map(s => ({ deger: s, ad: s }))

// Hesabın e-postası dışında hiçbir alan önceden dolu gelmez
const bos = (): KayitliAdres => ({
  id: '',
  ad: '',
  soyad: '',
  eposta: kullanici.kullanici?.email ?? '',
  telKod: '+90',
  telefon: '',
  sokak: '',
  katDaire: '',
  postaKodu: '',
  sehir: '',
  mahalle: ''
})

const form = reactive<KayitliAdres>(bos())
const hatalar = reactive<Record<string, string>>({})

const formGoster = computed(() => formAcik.value || adresStore.liste.length === 0)
const adresSecili = computed(() => adresStore.liste.some(a => a.id === odeme.adresId))

function hatalariTemizle() {
  Object.keys(hatalar).forEach(k => delete hatalar[k])
}

function yeniAdres() {
  Object.assign(form, bos())
  hatalariTemizle()
  formAcik.value = true
}

function duzenle(a: KayitliAdres) {
  Object.assign(form, a)
  hatalariTemizle()
  formAcik.value = true
}

function dogrula() {
  hatalariTemizle()

  if (!form.ad.trim()) hatalar.ad = 'Adını yaz.'
  if (!form.soyad.trim()) hatalar.soyad = 'Soyadını yaz.'
  if (!/^\S+@\S+\.\S+$/.test(form.eposta.trim())) hatalar.eposta = 'Geçerli bir e-posta gir.'
  if (form.telefon.length !== 10) hatalar.telefon = 'Telefon 10 haneli olmalı.'
  if (form.sokak.trim().length < 3) hatalar.sokak = 'Sokak ve numarayı yaz.'
  if (form.postaKodu.length !== 5) hatalar.postaKodu = 'Posta kodu 5 haneli olmalı.'
  if (!form.sehir) hatalar.sehir = 'Şehir seç.'
  if (!form.mahalle.trim()) hatalar.mahalle = 'Mahalleni yaz.'

  return Object.keys(hatalar).length === 0
}

async function kaydetDevam() {
  genelHata.value = ''
  if (!dogrula()) return

  kaydediliyor.value = true
  try {
    const kayit: KayitliAdres = { ...form, id: form.id || `a${Date.now()}` }
    await adresStore.kaydet(kayit)
    odeme.adresId = kayit.id
    formAcik.value = false
    odeme.adim = 'odeme'
  } catch (e: any) {
    genelHata.value = 'Adres kaydedilemedi: ' + e.message
  } finally {
    kaydediliyor.value = false
  }
}

function satir1(a: KayitliAdres) {
  return `${a.sokak} ${a.katDaire}`.trim().toLocaleUpperCase('tr')
}
</script>

<template>
  <div class="ck-adim">
    <p v-if="!adresStore.yuklendi" class="yukleniyor">Yükleniyor...</p>

    <!-- Kayıtlı adresler -->
    <template v-else-if="!formGoster">
      <h1 class="ck-baslik">STANDART TESLİMAT</h1>
      <h2 class="alt-baslik">ADRESLERİM</h2>

      <div
        v-for="a in adresStore.liste"
        :key="a.id"
        class="adres-kart"
        :class="{ secili: odeme.adresId === a.id }"
        @click="odeme.adresId = a.id"
      >
        <p class="ilk">{{ satir1(a) }}</p>
        <p>{{ a.postaKodu }} {{ a.mahalle }} / {{ a.sehir }}</p>
        <p>{{ a.ad }} {{ a.soyad }} {{ a.telKod }} {{ a.telefon }}</p>
        <button type="button" class="duzenle" @click.stop="duzenle(a)">DÜZENLE</button>
      </div>

      <button type="button" class="ekle" @click="yeniAdres">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 7v10M7 12h10" />
        </svg>
        ADRES EKLE
      </button>

      <div class="ck-alt">
        <BaseButton variant="metin" @click="odeme.adim = 'gonderi'">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M20 12H4M10 6l-6 6 6 6" />
          </svg>
          GÖNDERİ YÖNTEMİNE DÖN
        </BaseButton>
        <BaseButton variant="devam" class="ck-sag" :disabled="!adresSecili" @click="odeme.adim = 'odeme'">DEVAM ET</BaseButton>
      </div>
    </template>

    <!-- Adres formu -->
    <template v-else>
      <h1 class="ck-baslik">ADRESE STANDART GÖNDERİ</h1>
      <h2 class="alt-baslik">ALICI BİLGİLERİ</h2>

      <form novalidate class="form" @submit.prevent="kaydetDevam">
        <div class="iki">
          <FormAlan v-model="form.ad" etiket="ADI" otomatik="off" :hata="hatalar.ad" />
          <FormAlan v-model="form.soyad" etiket="SOYAD" :hata="hatalar.soyad" />
        </div>

        <div class="uc">
          <FormAlan v-model="form.eposta" etiket="E-POSTA" tip="email" otomatik="email" :hata="hatalar.eposta" />
          <FormSecim v-model="form.telKod" etiket="ÜLKE KODU" :secenekler="telKodlari" />
          <FormAlan
            v-model="form.telefon"
            etiket="TELEFON"
            mod="numeric"
            :azami="10"
            :bicim="rakamlar"
            :hata="hatalar.telefon"
          />
        </div>

        <h2 class="alt-baslik ust-bosluk">GÖNDERİ ADRESİ</h2>

        <FormAlan v-model="form.sokak" etiket="SOKAK VE NUMARA" :hata="hatalar.sokak" />
        <FormAlan v-model="form.katDaire" etiket="KAT, DAİRE..." :azami="15" sayac />

        <div class="yarim">
          <FormAlan
            v-model="form.postaKodu"
            etiket="POSTA KODU"
            mod="numeric"
            :azami="5"
            :bicim="rakamlar"
            :hata="hatalar.postaKodu"
          />
        </div>

        <div class="iki">
          <FormSecim v-model="form.sehir" etiket="ŞEHİR" :secenekler="sehirler" :hata="hatalar.sehir" />
          <FormAlan v-model="form.mahalle" etiket="MAHALLE" :hata="hatalar.mahalle" />
        </div>

        <p v-if="genelHata" class="genel-hata">{{ genelHata }}</p>

        <div class="ck-alt">
          <BaseButton variant="metin" @click="odeme.adim = 'gonderi'">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M20 12H4M10 6l-6 6 6 6" />
            </svg>
            GÖNDERİ YÖNTEMİNE DÖN
          </BaseButton>
          <BaseButton type="submit" variant="devam" class="ck-sag" :disabled="kaydediliyor">
            {{ kaydediliyor ? 'KAYDEDİLİYOR...' : 'DEVAM ET' }}
          </BaseButton>
        </div>
      </form>
    </template>
  </div>
</template>

<style scoped>
.yukleniyor {
  font-size: 12px;
  color: #777;
}

.alt-baslik {
  margin: 0 0 14px;
  font-size: 13px;
  font-weight: 700;
}

.alt-baslik.ust-bosluk {
  margin-top: 8px;
}

.adres-kart {
  position: relative;
  margin-bottom: 16px;
  padding: 16px;
  border: 1px solid var(--renk-kenar);
  cursor: pointer;
}

.adres-kart.secili {
  border-color: #000;
}

.adres-kart p {
  margin: 0 0 3px;
  font-size: 10px;
}

.adres-kart .ilk {
  font-size: 11px;
  font-weight: 700;
}

.duzenle {
  margin-top: 8px;
  padding: 0;
  border: none;
  background: none;
  font-size: 10px;
  font-weight: 700;
  color: #000;
  cursor: pointer;
}

.ekle {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0;
  border: none;
  background: none;
  font-size: 11px;
  font-weight: 700;
  color: #000;
  cursor: pointer;
}

.form {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 20px;
}

.iki {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.uc {
  display: grid;
  grid-template-columns: 1.3fr 0.7fr 1fr;
  gap: 16px;
}

.yarim {
  width: 50%;
}

.genel-hata {
  margin: 0;
  font-size: 12px;
  color: var(--renk-hata);
}
</style>