<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'giris-gerekli' })

const kullanici = useKullaniciStore()
const siparisStore = useSiparisStore()

const sekme = ref<'online' | 'magaza'>('online')
const bulMesaj = ref(false)

const yuklemeHata = ref(false)

async function siparisleriYukle() {
  yuklemeHata.value = false
  try {
    await siparisStore.siparisleriGetir()
  } catch (e: unknown) {
    console.error('Siparişler yüklenemedi:', e)
    yuklemeHata.value = true
  }
}

watch(
  () => kullanici.kullanici,
  (k) => {
    if (k) siparisleriYukle()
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
    await Promise.all([siparisleriYukle(), refreshNuxtData()])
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

useSayfaSeo({
  baslik: 'Siparişlerim',
  aciklama: 'Verdiğin siparişleri görüntüle ve iade et.',
  gizli: true
})
</script>

<template>
  <div>
    <h2>SİPARİŞLERİM</h2>

    <div class="sekmeler">
      <button type="button" :class="{ aktif: sekme === 'online' }" @click="sekme = 'online'">ONLİNE</button>
      <button type="button" :class="{ aktif: sekme === 'magaza' }" @click="sekme = 'magaza'">MAĞAZAYA GÖNDERİ</button>
    </div>

    <div v-if="siparisStore.yukleniyor" class="soluk">
      <BaseSpinner />
    </div>

    <DurumKutusu
      v-else-if="yuklemeHata"
      hata
      baslik="SİPARİŞLERİN YÜKLENEMEDİ"
      aciklama="Bir sorun oluştu. Lütfen tekrar dene."
      dugme="TEKRAR DENE"
      @eylem="siparisleriYukle()"
    />

    <div v-else-if="liste.length === 0" class="bos">
      <h3>{{ sekme === 'online' ? 'HENÜZ ONLİNE SİPARİŞİN YOK' : 'HENÜZ MAĞAZAYA GÖNDERİ SİPARİŞİN YOK' }}</h3>
      <p>Siparişini bulamıyorsan, belki de kayıt olmadan alışveriş yaptın.</p>
      <button type="button" @click="bulMesaj = true">SİPARİŞİ BUL</button>
      <p v-if="bulMesaj" class="mesaj">Kayıtsız sipariş arama bu projede yok.</p>
    </div>

    <div v-else class="liste">
      <OrderCard
        v-for="s in liste"
        :key="s.id"
        :baslik="tarihYaz(s.tarih)"
        :durum="s.durum.toLocaleUpperCase('tr')"
        :no="s.id"
        :toplam="fiyatYaz(s.toplam)"
      >
        <OrderLineItem
          v-for="(u, i) in s.urunler"
          :key="i"
          :gorsel="u.gorsel"
          :ad="u.ad"
          :beden="u.beden"
          :renk="u.renk"
          :adet="u.adet"
        />

        <template #islemler>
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
        </template>

        <template #alt>
          <p v-if="iadeHata?.id === s.id" class="hata">{{ iadeHata.mesaj }}</p>
        </template>
      </OrderCard>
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
  display: flex;
  justify-content: center;
  margin-top: 40px;
  color: var(--renk-soluk);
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

.islemler a {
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

@media (max-width: 1023px) {
  .sekmeler button {
    min-height: 44px;
    padding-bottom: 0;
  }

  .bos {
    margin-top: var(--bosluk-xl);
  }

  .bos button {
    min-height: 44px;
  }

  .islemler a,
  .iade {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 44px;
    min-height: 44px;
  }
}
</style>