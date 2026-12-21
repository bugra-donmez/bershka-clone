<script setup lang="ts">
import { doc, setDoc, writeBatch } from 'firebase/firestore'

// GEÇİCİ SAYFA: tohumlama bittikten sonra silinecek.
// ADMIN_UID gerçek uid ile değiştirilir (firestore.rules içindeki ile aynı).
const ADMIN_UID = 'ROidNZeqNpc0OYWeIDNHiGQSLmr2'

const { $db } = useNuxtApp()
const kullanici = useKullaniciStore()

const yetkili = computed(() => !!kullanici.kullanici && kullanici.kullanici.uid === ADMIN_UID)
const yukleniyor = ref(false)
const mesaj = ref('')
const hata = ref('')

async function tohumla() {
  if (!yetkili.value) return
  yukleniyor.value = true
  mesaj.value = ''
  hata.value = ''
  try {
    for (const u of TOHUM_URUNLER) {
      await setDoc(doc($db, 'urunler', String(u.id)), u)
    }
    mesaj.value = `${TOHUM_URUNLER.length} ürün yazıldı.`
  } catch (e: unknown) {
    hata.value = 'Yazılamadı: ' + hataMesaji(e)
  } finally {
    yukleniyor.value = false
  }
}

// Tüm ürünlerin stoklar/{id} dokümanını katalogdaki başlangıç stoğuyla yazar (iade testi için stoğu başa alır)
const stokYukleniyor = ref(false)
const katalog = useKatalogStore()

async function stoguBasaAl() {
  if (!yetkili.value) return
  stokYukleniyor.value = true
  mesaj.value = ''
  hata.value = ''
  try {
    const urunler = await katalog.tumunuGetir(true)
    // writeBatch en çok 500 işlem alır; 400'lük dilimlerle yazılır
    for (let i = 0; i < urunler.length; i += 400) {
      const batch = writeBatch($db)
      for (const u of urunler.slice(i, i + 400)) {
        batch.set(doc($db, 'stoklar', String(u.id)), { stok: u.stok })
      }
      await batch.commit()
    }
    katalog.stoklar = {}
    await katalog.stoklariGetir(true)
    mesaj.value = `${urunler.length} ürünün stoğu başlangıç değerine alındı.`
  } catch (e: unknown) {
    hata.value = 'Yazılamadı: ' + hataMesaji(e)
  } finally {
    stokYukleniyor.value = false
  }
}

useSayfaSeo({
  baslik: 'Ürün tohumlama',
  aciklama: 'Yönetici aracı: ürünleri veritabanına yazar.',
  gizli: true
})
</script>

<template>
  <main class="tohum">
    <h1>ÜRÜN TOHUMLAMA</h1>

    <p v-if="!kullanici.hazir">Yükleniyor…</p>
    <p v-else-if="!yetkili">Bu sayfa için yönetici girişi gerekir.</p>

    <template v-else>
      <ul>
        <li v-for="u in TOHUM_URUNLER" :key="u.id">
          urunler/{{ u.id }}: {{ u.ad }} ({{ u.renk }})
        </li>
      </ul>
      <button type="button" :disabled="yukleniyor" @click="tohumla">
        {{ yukleniyor ? 'YAZILIYOR…' : 'TOHUMLA' }}
      </button>
      <button type="button" class="ikinci" :disabled="stokYukleniyor" @click="stoguBasaAl">
        {{ stokYukleniyor ? 'YAZILIYOR…' : 'STOĞU BAŞA AL (stoklar)' }}
      </button>
      <p v-if="mesaj" class="mesaj">{{ mesaj }}</p>
      <p v-if="hata" class="hata">{{ hata }}</p>
    </template>
  </main>
</template>

<style scoped>
.tohum {
  max-width: 600px;
  margin: 48px auto;
  padding: 0 24px;
}

h1 {
  margin-bottom: 24px;
}

ul {
  margin-bottom: 24px;
  padding-left: 20px;
}

button {
  padding: 12px 24px;
  border: 0;
  background: #000;
  color: #fff;
  cursor: pointer;
}

button.ikinci {
  margin-left: 12px;
}

button:disabled {
  opacity: 0.5;
  cursor: default;
}

.mesaj {
  margin-top: 16px;
}

.hata {
  margin-top: 16px;
  color: #c00;
}
</style>
