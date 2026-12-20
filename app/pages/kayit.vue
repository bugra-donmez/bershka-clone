<script setup lang="ts">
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
  } catch (e: any) {
    hata.value = e.message
  } finally {
    yukleniyor.value = false
  }
}
</script>

<template>
  <div class="form-sayfa">
    <h1>Kayıt Ol</h1>

    <BaseInput v-model="ad" type="text" placeholder="Ad Soyad" />
    <BaseInput v-model="email" type="email" placeholder="E-posta" />
    <BaseInput v-model="sifre" type="password" placeholder="Şifre (en az 6 karakter)" @keyup.enter="gonder" />

    <p v-if="hata" class="hata">{{ hata }}</p>

    <BaseButton variant="sayfa" :disabled="yukleniyor" @click="gonder">
      {{ yukleniyor ? 'KAYDEDİLİYOR...' : 'KAYIT OL' }}
    </BaseButton>

    <p class="alt">Zaten hesabın var mı? <NuxtLink to="/giris">Giriş yap</NuxtLink></p>
  </div>
</template>

<style scoped>
.form-sayfa {
  max-width: 380px;
  margin: 40px auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

h1 {
  font-size: 20px;
  margin: 0 0 8px;
}





.hata {
  color: #d00;
  font-size: 13px;
  margin: 0;
}

.alt {
  font-size: 13px;
  margin: 8px 0 0;
}

.alt a {
  color: #000;
}
</style>