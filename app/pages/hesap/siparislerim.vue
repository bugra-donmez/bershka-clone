<script setup lang="ts">
const kullanici = useKullaniciStore()
const siparisStore = useSiparisStore()

const sekme = ref<'online' | 'magaza'>('online')
const bulMesaj = ref(false)

watch(
  () => kullanici.kullanici,
  (k) => {
    if (k) siparisStore.siparisleriGetir()
  },
  { immediate: true }
)

const liste = computed(() =>
  siparisStore.siparisler.filter((s) => {
    const magaza = s.teslimat?.yontem === 'magaza' || s.teslimat?.yontem === 'nokta'
    return sekme.value === 'magaza' ? magaza : !magaza
  })
)

function tarihYaz(iso: string) {
  return new Date(iso).toLocaleString('tr-TR', { dateStyle: 'medium', timeStyle: 'short' })
}

const iadeEdilen = ref<string | null>(null)
const iadeHata = ref<{ id: string, mesaj: string } | null>(null)

async function iadeEt(id: string) {
  if (!confirm('Siparişin tamamı iade edilecek. Onaylıyor musun?')) return
  iadeEdilen.value = id
  iadeHata.value = null
  try {
    await siparisStore.iadeEt(id)
    await Promise.all([siparisStore.siparisleriGetir(), refreshNuxtData()])
  } catch (e) {
    console.error('İade yapılamadı:', e)
    iadeHata.value = {
      id,
      mesaj: e instanceof IadeYapilamaz ? 'Bu sipariş iade edilemiyor.' : 'İade yapılamadı, lütfen tekrar dene.'
    }
  } finally {
    iadeEdilen.value = null
  }
}
</script>

<template>
  <div>
    <h2>SİPARİŞLERİM</h2>

    <div class="sekmeler">
      <button type="button" :class="{ aktif: sekme === 'online' }" @click="sekme = 'online'">ONLİNE</button>
      <button type="button" :class="{ aktif: sekme === 'magaza' }" @click="sekme = 'magaza'">MAĞAZAYA GÖNDERİ</button>
    </div>

    <p v-if="siparisStore.yukleniyor" class="soluk">Yükleniyor...</p>

    <div v-else-if="liste.length === 0" class="bos">
      <h3>{{ sekme === 'online' ? 'HENÜZ ONLİNE SİPARİŞİN YOK' : 'HENÜZ MAĞAZAYA GÖNDERİ SİPARİŞİN YOK' }}</h3>
      <p>Siparişini bulamıyorsan, belki de kayıt olmadan alışveriş yaptın.</p>
      <button type="button" @click="bulMesaj = true">SİPARİŞİ BUL</button>
      <p v-if="bulMesaj" class="mesaj">Kayıtsız sipariş arama bu projede yok.</p>
    </div>

    <div v-else class="liste">
      <article v-for="s in liste" :key="s.id" class="siparis">
        <div class="baslik">
          <span>{{ tarihYaz(s.tarih) }}</span>
          <b>{{ s.durum.toLocaleUpperCase('tr') }}</b>
        </div>
        <p class="no">Sipariş no: {{ s.id }}</p>

        <div class="urunler">
          <div v-for="(u, i) in s.urunler" :key="i" class="urun">
            <img :src="u.gorsel" :alt="u.ad" />
            <div>
              <p class="ad">{{ u.ad.toLocaleUpperCase('tr') }}</p>
              <p class="alt">{{ u.beden }} · {{ u.renk.toLocaleUpperCase('tr') }} · {{ u.adet }} ADET</p>
            </div>
          </div>
        </div>

        <div class="alt-satir">
          <b>{{ fiyatYaz(s.toplam) }}</b>
          <div class="islemler">
            <button
              v-if="s.durum === 'Hazırlanıyor'"
              type="button"
              class="iade"
              :disabled="iadeEdilen === s.id"
              @click="iadeEt(s.id)"
            >
              {{ iadeEdilen === s.id ? 'İADE EDİLİYOR...' : 'İADE ET' }}
            </button>
            <NuxtLink :to="`/siparis-alindi/${s.id}`">DETAY</NuxtLink>
          </div>
        </div>
        <p v-if="iadeHata?.id === s.id" class="hata">{{ iadeHata.mesaj }}</p>
      </article>
    </div>
  </div>
</template>

<style scoped>
h2 {
  margin: 8px 0 22px;
  font-size: 16px;
  font-weight: 700;
}

.sekmeler {
  display: flex;
  gap: 24px;
  border-bottom: 1px solid var(--renk-kenar);
}

.sekmeler button {
  margin-bottom: -1px;
  padding: 0 0 14px;
  border: none;
  border-bottom: 2px solid transparent;
  background: none;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.3px;
  color: #777;
  cursor: pointer;
}

.sekmeler button.aktif {
  border-bottom-color: #000;
  color: #000;
}

.soluk {
  margin-top: 40px;
  font-size: 12px;
  color: #777;
}

.bos {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 320px;
  margin: 100px auto 0;
  text-align: center;
}

.bos h3 {
  margin: 0 0 8px;
  font-size: 18px;
  font-weight: 700;
}

.bos p {
  margin: 0 0 22px;
  font-size: 13px;
  line-height: 1.5;
}

.bos button {
  height: 48px;
  padding: 0 16px;
  border: none;
  background: #000;
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.bos .mesaj {
  margin: 16px 0 0;
  font-size: 11px;
  color: #777;
}

.liste {
  margin-top: 28px;
}

.siparis {
  margin-bottom: 20px;
  padding: 18px;
  border: 1px solid var(--renk-kenar);
}

.baslik {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
}

.no {
  margin: 4px 0 14px;
  font-size: 11px;
  color: #777;
}

.urunler {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.urun {
  display: flex;
  gap: 12px;
}

.urun img {
  width: 48px;
  height: 66px;
  object-fit: cover;
  background: var(--renk-gorsel-zemin);
}

.urun p {
  margin: 0;
  font-size: 11px;
}

.ad {
  font-weight: 700;
}

.alt {
  margin-top: 4px !important;
  color: #777;
}

.alt-satir {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid var(--renk-kenar);
  font-size: 13px;
}

.alt-satir a {
  font-size: 11px;
  font-weight: 700;
  color: #000;
}

.islemler {
  display: flex;
  align-items: center;
  gap: 16px;
}

.iade {
  padding: 0;
  border: none;
  background: none;
  font-size: 11px;
  font-weight: 700;
  color: #000;
  text-decoration: underline;
  cursor: pointer;
}

.iade:disabled {
  color: #777;
  cursor: default;
}

.hata {
  margin: 8px 0 0;
  font-size: 11px;
  color: #c00;
}
</style>