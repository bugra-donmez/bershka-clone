<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'misafir' })

const store = useKullaniciStore()

const email = ref('')
const sifre = ref('')
const hata = ref('')
const yukleniyor = ref(false)

async function gonder() {
  hata.value = ''

  if (!email.value.trim() || !sifre.value) {
    hata.value = 'E-posta ve şifreni gir.'
    return
  }

  yukleniyor.value = true
  try {
    await store.girisYap(email.value.trim(), sifre.value)
    await navigateTo('/')
  } catch (e: unknown) {
    hata.value = hataMesaji(e)
  } finally {
    yukleniyor.value = false
  }
}

useSayfaSeo({
  baslik: 'Giriş yap',
  aciklama: 'Hesabına giriş yap.',
  gizli: true
})
</script>

<template>
  <h1>Giriş Yap</h1>

  <BaseInput v-model="email" type="email" placeholder="E-posta" />
  <BaseInput v-model="sifre" type="password" placeholder="Şifre" @keyup.enter="gonder" />

  <BaseError v-if="hata" boyut="13" class="hata">{{ hata }}</BaseError>

  <BaseButton variant="sayfa" :disabled="yukleniyor" @click="gonder">
    {{ yukleniyor ? 'GİRİŞ YAPILIYOR...' : 'GİRİŞ YAP' }}
  </BaseButton>

  <p class="alt">Hesabın yok mu? <NuxtLink to="/kayit">Kayıt ol</NuxtLink></p>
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