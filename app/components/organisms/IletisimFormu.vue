<script setup lang="ts">
import type { IletisimForm, IletisimHata } from '~/types/bilgi'

// Doğrulamalı iletişim formu. Hiçbir yere yazılmaz, ağ isteği yapılmaz (demo)
const EMAIL_KALIBI = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MESAJ_EN_AZ = 10

const bos = (): IletisimForm => ({ ad: '', email: '', konu: '', mesaj: '' })

const form = reactive<IletisimForm>(bos())
const hatalar = ref<IletisimHata>({})
const gonderildi = ref(false)

function dogrula(): IletisimHata {
  const h: IletisimHata = {}
  if (!form.ad.trim()) h.ad = 'Adını gir.'
  if (!form.email.trim()) h.email = 'E-posta adresini gir.'
  else if (!EMAIL_KALIBI.test(form.email.trim())) h.email = 'Geçerli bir e-posta adresi gir.'
  if (!form.konu) h.konu = 'Bir konu seç.'
  if (!form.mesaj.trim()) h.mesaj = 'Mesajını yaz.'
  else if (form.mesaj.trim().length < MESAJ_EN_AZ) h.mesaj = `Mesaj en az ${MESAJ_EN_AZ} karakter olmalı.`
  return h
}

function gonder() {
  gonderildi.value = false
  hatalar.value = dogrula()
  if (Object.keys(hatalar.value).length > 0) return
  Object.assign(form, bos())
  gonderildi.value = true
}
</script>

<template>
  <form class="form" novalidate @submit.prevent="gonder">
    <FormAlan v-model="form.ad" etiket="Ad" otomatik="name" :hata="hatalar.ad" />
    <FormAlan v-model="form.email" etiket="E-posta" tip="email" mod="email" otomatik="email" :hata="hatalar.email" />
    <FormSecim v-model="form.konu" etiket="Konu" :secenekler="ILETISIM_KONULARI" :hata="hatalar.konu" />
    <FormMetin v-model="form.mesaj" etiket="Mesaj" :hata="hatalar.mesaj" />

    <BaseButton variant="devam" type="submit">GÖNDER</BaseButton>

    <p v-if="gonderildi" class="basari" role="status">Mesajınız alındı (demo)</p>
  </form>
</template>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: var(--bosluk-m);
  max-width: 480px;
  margin-top: var(--bosluk-l);
}

.form > button {
  align-self: flex-start;
}

.basari {
  margin: 0;
  font-size: var(--yazi-orta);
  color: var(--renk-yesil);
}
</style>
