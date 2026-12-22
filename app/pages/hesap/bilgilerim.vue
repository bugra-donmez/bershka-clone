<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'giris-gerekli' })

import { rakamlar } from '~/utils/kart'
import { SEHIRLER } from '~/utils/sehirler'

const kullanici = useKullaniciStore()
const profil = useProfilStore()

const ad = ref('')
const soyad = ref('')
const dogum = ref('')
const tercih = ref<'kadin' | 'erkek' | ''>('')

// TC kimlik no sadece formda durur, kaydedilmez
const f = reactive({
  tur: 'ozel' as 'ozel' | 'sirket',
  ad: '',
  soyad: '',
  tc: '',
  eposta: '',
  telKod: '+90',
  telefon: '',
  sokak: '',
  katDaire: '',
  postaKodu: '',
  sehir: '',
  mahalle: ''
})

const kisiselMesaj = ref('')
const hesapMesaj = ref('')
const faturaMesaj = ref('')
const faturaHata = reactive<Record<string, string>>({})

const telKodlari = ['+90', '+49', '+44', '+33', '+1'].map(k => ({ deger: k, ad: k }))
const sehirler = SEHIRLER.map(s => ({ deger: s, ad: s }))

function dogumBicimle(v: string) {
  const d = rakamlar(v).slice(0, 8)
  if (d.length > 4) return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`
  if (d.length > 2) return `${d.slice(0, 2)}/${d.slice(2)}`
  return d
}

function doldur() {
  const p = profil.profil
  ad.value = p.ad || kullanici.kullanici?.ad || ''
  soyad.value = p.soyad
  dogum.value = p.dogum
  tercih.value = p.tercih
  Object.assign(f, { ...p.fatura, tc: '' })
  if (!f.eposta) f.eposta = kullanici.kullanici?.email ?? ''
}

watch(
  () => profil.yuklendi,
  (y) => {
    if (y) doldur()
  },
  { immediate: true }
)

async function kisiselKaydet() {
  kisiselMesaj.value = ''
  try {
    await profil.kaydet({
      ad: ad.value.trim(),
      soyad: soyad.value.trim(),
      dogum: dogum.value,
      tercih: tercih.value
    })
    kisiselMesaj.value = 'Kaydedildi ✓'
  } catch (e: unknown) {
    kisiselMesaj.value = 'Kaydedilemedi: ' + hataMesaji(e)
  }
}

async function parolaDegistir() {
  hesapMesaj.value = ''
  const e = kullanici.kullanici?.email
  if (!e) return

  try {
    await kullanici.sifreSifirla(e)
    hesapMesaj.value = 'Parola sıfırlama bağlantısını e-posta adresine gönderdik.'
  } catch (err: unknown) {
    hesapMesaj.value = hataMesaji(err)
  }
}

function kapaliMesaj() {
  hesapMesaj.value = 'Bu işlem bu projede kapalı.'
}

async function faturaKaydet() {
  faturaMesaj.value = ''
  Object.keys(faturaHata).forEach(k => delete faturaHata[k])

  if (f.tc && f.tc.length !== 11) faturaHata.tc = 'TC kimlik no 11 haneli olmalı.'
  if (f.eposta && !/^\S+@\S+\.\S+$/.test(f.eposta)) faturaHata.eposta = 'Geçerli bir e-posta gir.'
  if (f.telefon && f.telefon.length !== 10) faturaHata.telefon = 'Telefon 10 haneli olmalı.'
  if (f.postaKodu && f.postaKodu.length !== 5) faturaHata.postaKodu = 'Posta kodu 5 haneli olmalı.'
  if (Object.keys(faturaHata).length) return

  try {
    const { tc, ...fatura } = f
    await profil.kaydet({ fatura })
    faturaMesaj.value = 'Kaydedildi ✓'
  } catch (e: unknown) {
    faturaMesaj.value = 'Kaydedilemedi: ' + hataMesaji(e)
  }
}

useSayfaSeo({
  baslik: 'Bilgilerim',
  aciklama: 'Kişisel ve hesap bilgilerini düzenle.',
  gizli: true
})
</script>

<template>
  <div class="sayfa">
    <p v-if="!profil.yuklendi" class="soluk">Yükleniyor...</p>

    <template v-else>
      <!-- Kişisel bilgiler -->
      <h2>KİŞİSEL BİLGİLER</h2>

      <div class="iki">
        <FormAlan v-model="ad" etiket="ADI" otomatik="off" />
        <FormAlan v-model="soyad" etiket="SOYAD" />
      </div>

      <div class="kutu mavi">
        <b>DOĞUM GÜNÜNDE 250,00 TL ALMAK İSTER MİSİN?</b>
        <p>Tek yapman gereken, doğum gününün ne zaman olduğunu bize en az 30 gün öncesinden bildirmek</p>
      </div>

      <div class="dogum">
        <FormAlan v-model="dogum" etiket="DOĞUM TARİHİ" mod="numeric" :azami="10" :bicim="dogumBicimle" />
      </div>

      <p class="tercih-baslik">Alışveriş tercihlerini seç</p>
      <div class="tercih">
        <button type="button" :class="{ aktif: tercih === 'kadin' }" @click="tercih = 'kadin'">KADIN</button>
        <button type="button" :class="{ aktif: tercih === 'erkek' }" @click="tercih = 'erkek'">ERKEK</button>
      </div>

      <button type="button" class="kaydet" @click="kisiselKaydet">KAYDET</button>
      <p v-if="kisiselMesaj" class="mesaj">{{ kisiselMesaj }}</p>

      <!-- Hesap ve parola -->
      <h2 class="bolum">HESAP VE PAROLA</h2>

      <div class="satirlar">
        <div class="satir">
          <span class="ikon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" />
              <path d="M3 6l9 7 9-7" />
            </svg>
            {{ kullanici.kullanici?.email }}
          </span>
          <button type="button" @click="kapaliMesaj">DEĞİŞTİR</button>
        </div>

        <div class="satir">
          <span class="ikon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <rect x="5" y="11" width="14" height="10" />
              <path d="M8 11V8a4 4 0 118 0v3" />
            </svg>
            PAROLAYI DEĞİŞTİR
          </span>
          <button type="button" @click="parolaDegistir">DEĞİŞTİR</button>
        </div>

        <button type="button" class="satir sil" @click="kapaliMesaj">
          <span class="ikon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13" />
            </svg>
            HESABI SİL
          </span>
          <BaseIcon ad="ok-sag" :boyut="18" />
        </button>
      </div>

      <p v-if="hesapMesaj" class="mesaj">{{ hesapMesaj }}</p>

      <!-- Fatura bilgileri -->
      <h2 class="bolum">FATURA BİLGİLERİ</h2>

      <div class="turler">
        <button type="button" :class="{ aktif: f.tur === 'ozel' }" @click="f.tur = 'ozel'">ÖZEL KİŞİ</button>
        <button type="button" :class="{ aktif: f.tur === 'sirket' }" @click="f.tur = 'sirket'">ŞİRKET</button>
      </div>

      <div class="form">
        <div class="iki">
          <FormAlan v-model="f.ad" etiket="ADI" />
          <FormAlan v-model="f.soyad" etiket="SOYAD" />
        </div>

        <div class="yarim">
          <FormAlan
            v-model="f.tc"
            etiket="TC.KİMLİK NO"
            mod="numeric"
            :azami="11"
            :bicim="rakamlar"
            :hata="faturaHata.tc"
          />
        </div>

        <div class="uc">
          <FormAlan v-model="f.eposta" etiket="E-POSTA" tip="email" :hata="faturaHata.eposta" />
          <FormSecim v-model="f.telKod" etiket="ÜLKE KODU" :secenekler="telKodlari" />
          <FormAlan
            v-model="f.telefon"
            etiket="TELEFON"
            mod="numeric"
            :azami="10"
            :bicim="rakamlar"
            :hata="faturaHata.telefon"
          />
        </div>

        <FormAlan v-model="f.sokak" etiket="SOKAK VE NUMARA" />
        <FormAlan v-model="f.katDaire" etiket="KAT, DAİRE..." :azami="15" sayac />

        <div class="yarim">
          <FormAlan
            v-model="f.postaKodu"
            etiket="POSTA KODU"
            mod="numeric"
            :azami="5"
            :bicim="rakamlar"
            :hata="faturaHata.postaKodu"
          />
        </div>

        <div class="iki">
          <FormSecim v-model="f.sehir" etiket="ŞEHİR" :secenekler="sehirler" />
          <FormAlan v-model="f.mahalle" etiket="MAHALLE" />
        </div>
      </div>

      <button type="button" class="kaydet" @click="faturaKaydet">KAYDET</button>
      <p v-if="faturaMesaj" class="mesaj">{{ faturaMesaj }}</p>
    </template>
  </div>
</template>

<style scoped>
.sayfa {
  max-width: 545px;
}

.soluk {
  font-size: 12px;
  color: #777;
}

h2 {
  margin: 8px 0 22px;
  font-size: 16px;
  font-weight: 700;
}

h2.bolum {
  margin-top: 56px;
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

.dogum {
  width: 130px;
  margin-top: 36px;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.kutu {
  margin-top: 28px;
  padding: 14px 16px;
}

.kutu.mavi {
  background: #f1f4f8;
}

.kutu b {
  font-size: 12px;
}

.kutu p {
  margin: 6px 0 0;
  font-size: 10px;
  line-height: 1.5;
}

.tercih-baslik {
  margin: 34px 0 14px;
  font-size: 11px;
}

.tercih,
.turler {
  display: flex;
  gap: 16px;
}

.turler {
  margin-bottom: 26px;
}

.tercih button,
.turler button {
  height: 26px;
  padding: 0 8px;
  border: 1px solid #aaa;
  background: #fff;
  font-size: 11px;
  letter-spacing: 0.3px;
  color: #777;
  cursor: pointer;
}

.tercih button.aktif,
.turler button.aktif {
  border-color: #000;
  font-weight: 700;
  color: #000;
}

.kaydet {
  height: 48px;
  margin-top: 32px;
  padding: 0 16px;
  border: none;
  background: #000;
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.3px;
  cursor: pointer;
}

.mesaj {
  margin: 12px 0 0;
  font-size: 11px;
  color: #444;
}

.satirlar {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.satir {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 50px;
  padding: 0 14px;
  border: 1px solid var(--renk-kenar);
  background: #fff;
  font-size: 11px;
  font-weight: 700;
  color: #000;
}

.satir > button {
  padding: 0;
  border: none;
  background: none;
  font-size: 11px;
  font-weight: 700;
  color: #000;
  cursor: pointer;
}

.satir.sil {
  width: 100%;
  cursor: pointer;
}

.ikon {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}

@media (max-width: 1023px) {
  .tercih button,
  .turler button {
    min-width: 72px;
    height: 44px;
  }

  .kaydet {
    min-width: 120px;
  }

  .satir {
    gap: var(--bosluk-12);
    height: auto;
    min-height: 50px;
  }

  .satir > button {
    min-width: 44px;
    min-height: 44px;
  }

  .ikon {
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .ikon svg {
    flex: 0 0 auto;
  }
}

@media (max-width: 767px) {
  .iki,
  .uc {
    grid-template-columns: minmax(0, 1fr);
  }

  .yarim,
  .dogum {
    width: 100%;
  }

  .kaydet {
    width: 100%;
  }
}
</style>