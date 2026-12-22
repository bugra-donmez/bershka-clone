<script setup lang="ts">
import type { KullaniciYorumu } from '~/types/yorum'
import { YORUM_BASLIK_AZAMI, YORUM_METIN_AZAMI } from '~/types/yorum'

// Yorum yazma/düzenleme formu: puan, başlık, metin; doğrulama ve kayıt (yorum store'u).
const props = defineProps<{
  urunId: number
  mevcut?: KullaniciYorumu | null
}>()

const emit = defineEmits<{ kaydedildi: [], vazgec: [] }>()

const yorumStore = useYorumStore()

const puan = ref(props.mevcut?.puan ?? 0)
const baslik = ref(props.mevcut?.baslik ?? '')
const metin = ref(props.mevcut?.metin ?? '')
const hatalar = reactive({ puan: '', baslik: '', metin: '' })
const genelHata = ref('')
const gonderiliyor = ref(false)

function dogrula(): boolean {
  hatalar.puan = puan.value >= 1 && puan.value <= 5 ? '' : 'Lütfen bir puan seç.'
  hatalar.baslik = baslik.value.trim() ? '' : 'Başlık yaz.'
  const uzunluk = metin.value.trim().length
  hatalar.metin = uzunluk < 10
    ? 'Yorumun en az 10 karakter olmalı.'
    : (uzunluk > YORUM_METIN_AZAMI ? `Yorumun en fazla ${YORUM_METIN_AZAMI} karakter olabilir.` : '')
  return !hatalar.puan && !hatalar.baslik && !hatalar.metin
}

async function gonder() {
  genelHata.value = ''
  if (!dogrula()) return
  gonderiliyor.value = true
  try {
    await yorumStore.kaydet(props.urunId, { puan: puan.value, baslik: baslik.value, metin: metin.value })
    emit('kaydedildi')
  } catch (e: unknown) {
    genelHata.value = hataMesaji(e)
  } finally {
    gonderiliyor.value = false
  }
}
</script>

<template>
  <form class="yorum-formu" novalidate @submit.prevent="gonder">
    <h3>{{ mevcut ? 'YORUMUNU DÜZENLE' : 'YORUM YAZ' }}</h3>

    <YildizSecimi v-model="puan" etiket="PUANIN" :hata="hatalar.puan" />
    <FormAlan v-model="baslik" etiket="Başlık" :azami="YORUM_BASLIK_AZAMI" sayac :hata="hatalar.baslik" />
    <FormMetin v-model="metin" etiket="Yorumun" :satir="5" :hata="hatalar.metin" />
    <p class="sayac" :class="{ asildi: metin.length > YORUM_METIN_AZAMI }">{{ metin.length }}/{{ YORUM_METIN_AZAMI }}</p>

    <BaseError v-if="genelHata" boyut="12" role="alert">{{ genelHata }}</BaseError>

    <div class="islemler">
      <BaseButton type="submit" variant="devam" :disabled="gonderiliyor">
        {{ gonderiliyor ? 'GÖNDERİLİYOR...' : (mevcut ? 'GÜNCELLE' : 'GÖNDER') }}
      </BaseButton>
      <BaseButton variant="metin" :disabled="gonderiliyor" @click="emit('vazgec')">VAZGEÇ</BaseButton>
    </div>
  </form>
</template>

<style scoped>
.yorum-formu {
  display: flex;
  flex-direction: column;
  gap: var(--bosluk-m);
  max-width: 560px;
  padding: var(--bosluk-l) 0;
}

h3 {
  margin: 0;
  font-size: var(--yazi-normal);
  font-weight: 700;
  letter-spacing: var(--harf-araligi-ince);
}

.sayac {
  margin: calc(var(--bosluk-m) * -1 + var(--bosluk-4)) 0 0;
  font-size: var(--yazi-10);
  text-align: right;
  color: var(--renk-soluk);
}

.sayac.asildi {
  color: var(--renk-hata);
}

.islemler {
  display: flex;
  align-items: center;
  gap: var(--bosluk-l);
}

@media (max-width: 1023px) {
  .yorum-formu {
    width: 100%;
    min-width: 0;
  }

  .yorum-formu :deep(input) {
    min-height: 44px;
  }

  .islemler {
    flex-wrap: wrap;
  }

  .islemler .base-button {
    min-height: 44px;
  }
}
</style>
