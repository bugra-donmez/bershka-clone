<script setup lang="ts">
import type { KayitliAdres, AdresHatalari } from '~/types/adres'
import { rakamlar } from '~/utils/kart'
import { SEHIRLER } from '~/utils/sehirler'

// Adres ekleme/düzenleme formu. Kaydı üst bileşen yapar; burada yalnızca alanlar ve doğrulama var.
const props = defineProps<{
  baslangic: KayitliAdres
  kaydediliyor?: boolean
  hata?: string
}>()

const emit = defineEmits<{ kaydet: [KayitliAdres]; vazgec: [] }>()

const telKodlari = ['+90', '+49', '+44', '+33', '+1'].map(k => ({ deger: k, ad: k }))
const sehirler = SEHIRLER.map(s => ({ deger: s, ad: s }))

const form = reactive<KayitliAdres>({ ...props.baslangic })
const hatalar = reactive<AdresHatalari>({})

// Alandan çıkınca yalnızca o alan denetlenir
function alanDogrula(alan: keyof KayitliAdres) {
  const mesaj = adresAlanHatasi(alan, form)
  if (mesaj) hatalar[alan] = mesaj
  else delete hatalar[alan]
}

function gonder() {
  const bulunan = adresHatalari(form)
  Object.keys(hatalar).forEach(k => delete hatalar[k as keyof KayitliAdres])
  Object.assign(hatalar, bulunan)
  if (Object.keys(bulunan).length > 0) {
    // İlk hatalı alana odaklan
    nextTick(() => {
      const mesaj = document.querySelector('.adres-formu .mesaj')
      mesaj?.closest('.alan')?.querySelector<HTMLElement>('input, select')?.focus()
    })
    return
  }
  emit('kaydet', { ...form, id: form.id || `a${Date.now()}` })
}
</script>

<template>
  <form class="adres-formu" novalidate @submit.prevent="gonder">
    <div class="iki">
      <div @focusout="alanDogrula('ad')">
        <FormAlan v-model="form.ad" etiket="ADI" otomatik="given-name" :hata="hatalar.ad" />
      </div>
      <div @focusout="alanDogrula('soyad')">
        <FormAlan v-model="form.soyad" etiket="SOYAD" otomatik="family-name" :hata="hatalar.soyad" />
      </div>
    </div>

    <div @focusout="alanDogrula('eposta')">
      <FormAlan v-model="form.eposta" etiket="E-POSTA" tip="email" otomatik="email" :hata="hatalar.eposta" />
    </div>

    <div class="tel">
      <FormSecim v-model="form.telKod" etiket="ÜLKE KODU" :secenekler="telKodlari" />
      <div @focusout="alanDogrula('telefon')">
        <FormAlan
          v-model="form.telefon"
          etiket="TELEFON"
          mod="numeric"
          otomatik="tel-national"
          :azami="10"
          :bicim="rakamlar"
          :hata="hatalar.telefon"
        />
      </div>
    </div>

    <div @focusout="alanDogrula('sokak')">
      <FormAlan v-model="form.sokak" etiket="SOKAK VE NUMARA" :hata="hatalar.sokak" />
    </div>
    <FormAlan v-model="form.katDaire" etiket="KAT, DAİRE..." :azami="15" sayac />

    <div class="iki">
      <div @focusout="alanDogrula('postaKodu')">
        <FormAlan
          v-model="form.postaKodu"
          etiket="POSTA KODU"
          mod="numeric"
          otomatik="postal-code"
          :azami="5"
          :bicim="rakamlar"
          :hata="hatalar.postaKodu"
        />
      </div>
      <div @focusout="alanDogrula('sehir')">
        <FormSecim v-model="form.sehir" etiket="ŞEHİR" :secenekler="sehirler" :hata="hatalar.sehir" />
      </div>
    </div>

    <div @focusout="alanDogrula('mahalle')">
      <FormAlan v-model="form.mahalle" etiket="MAHALLE" :hata="hatalar.mahalle" />
    </div>

    <BaseError v-if="hata" boyut="12">{{ hata }}</BaseError>

    <div class="dugmeler">
      <BaseButton variant="cerceveli" :disabled="kaydediliyor" @click="emit('vazgec')">VAZGEÇ</BaseButton>
      <BaseButton variant="devam" type="submit" :disabled="kaydediliyor">
        {{ kaydediliyor ? 'KAYDEDİLİYOR...' : 'KAYDET' }}
      </BaseButton>
    </div>
  </form>
</template>

<style scoped>
.adres-formu {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.iki {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--bosluk-m);
}

.tel {
  display: grid;
  grid-template-columns: 0.6fr 1.4fr;
  gap: var(--bosluk-m);
}

.dugmeler {
  display: flex;
  gap: var(--bosluk-12);
}

.dugmeler > * {
  flex: 1;
}

@media (max-width: 767px) {
  .iki,
  .tel {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
