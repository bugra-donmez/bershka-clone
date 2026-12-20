<script setup lang="ts">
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
  } catch (e: any) {
    hata.value = e.message
  } finally {
    yukleniyor.value = false
  }
}
</script>

<template>
  <div class="form-sayfa">
    <h1>Giriş Yap</h1>

    <BaseInput v-model="email" type="email" placeholder="E-posta" />
    <BaseInput v-model="sifre" type="password" placeholder="Şifre" @keyup.enter="gonder" />

    <p v-if="hata" class="hata">{{ hata }}</p>

    <BaseButton variant="sayfa" :disabled="yukleniyor" @click="gonder">
      {{ yukleniyor ? 'GİRİŞ YAPILIYOR...' : 'GİRİŞ YAP' }}
    </BaseButton>

    <p class="alt">Hesabın yok mu? <NuxtLink to="/kayit">Kayıt ol</NuxtLink></p>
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