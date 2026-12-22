<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'misafir' })

const store = useKullaniciStore()

const ad = ref('')
const email = ref('')
const sifre = ref('')
const hata = ref('')
const yukleniyor = ref(false)

async function gonder() {
  hata.value = ''

  if (!ad.value.trim() || !email.value.trim() || !sifre.value) {
    hata.value = 'Tüm alanları doldur.'
    return
  }
  if (sifre.value.length < 6) {
    hata.value = 'Şifre en az 6 karakter olmalı.'
    return
  }

  yukleniyor.value = true
  try {
    await store.kayitOl(ad.value.trim(), email.value.trim(), sifre.value)
    await navigateTo('/')
  } catch (e: unknown) {
    hata.value = hataMesaji(e)
  } finally {
    yukleniyor.value = false
  }
}

useSayfaSeo({
  baslik: 'Kayıt ol',
  aciklama: 'Yeni bir hesap oluştur.',
  gizli: true
})
</script>

<template>
  <h1>Kayıt Ol</h1>

  <BaseInput v-model="ad" type="text" placeholder="Ad Soyad" />
  <BaseInput v-model="email" type="email" placeholder="E-posta" />
  <BaseInput v-model="sifre" type="password" placeholder="Şifre (en az 6 karakter)" @keyup.enter="gonder" />

  <BaseError v-if="hata" boyut="13" class="hata">{{ hata }}</BaseError>

  <BaseButton variant="sayfa" :disabled="yukleniyor" @click="gonder">
    {{ yukleniyor ? 'KAYDEDİLİYOR...' : 'KAYIT OL' }}
  </BaseButton>

  <p class="alt">Zaten hesabın var mı? <NuxtLink to="/giris">Giriş yap</NuxtLink></p>
</template>

<style scoped>
h1 {
  font-size: 20px;
  margin: 0 0 8px;
}





.hata {
  margin: 0;
}

.alt {
  font-size: 13px;
  margin: 8px 0 0;
}

.alt a {
  color: #000;
}

@media (max-width: 1023px) {
  .base-input,
  .base-button {
    min-height: 44px;
  }

  .alt a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
  }
}
</style>