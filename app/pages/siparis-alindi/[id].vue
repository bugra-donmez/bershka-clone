<script setup lang="ts">
import type { Siparis } from '~/types/siparis'

definePageMeta({ layout: 'odeme', middleware: 'giris-gerekli' })

const kullaniciStore = useKullaniciStore()
const siparisStore = useSiparisStore()
const route = useRoute()

const siparis = ref<Siparis | null>(null)
const yuklendi = ref(false)
const hata = ref(false)

async function siparisiYukle() {
  hata.value = false
  try {
    siparis.value = await siparisStore.tekSiparis(route.params.id as string)
  } catch (e) {
    console.error('Sipariş yüklenemedi:', e)
    hata.value = true
  } finally {
    yuklendi.value = true
  }
}

watch(
  () => kullaniciStore.kullanici,
  (k) => {
    if (k) siparisiYukle()
  },
  { immediate: true }
)

const iadeEdiliyor = ref(false)
const iadeHata = ref('')

async function iadeEt() {
  if (!siparis.value) return
  if (!confirm('Siparişin tamamı iade edilecek. Onaylıyor musun?')) return
  iadeEdiliyor.value = true
  iadeHata.value = ''
  try {
    await siparisStore.iadeEt(siparis.value.id)
    await Promise.all([siparisiYukle(), refreshNuxtData()])
  } catch (e) {
    console.error('İade yapılamadı:', e)
    iadeHata.value = e instanceof IadeYapilamaz
      ? 'Bu sipariş iade edilemiyor.'
      : 'İade yapılamadı, lütfen tekrar dene.'
  } finally {
    iadeEdiliyor.value = false
  }
}

useSayfaSeo({
  baslik: 'Siparişin alındı',
  aciklama: 'Sipariş özeti ve teslimat bilgileri.',
  gizli: true
})
</script>

<template>
  <div class="sayfa">
    <div v-if="!yuklendi" class="soluk">
      <BaseSpinner />
    </div>

    <DurumKutusu
      v-else-if="hata"
      hata
      baslik="SİPARİŞ YÜKLENEMEDİ"
      aciklama="Bir sorun oluştu. Lütfen tekrar dene."
      dugme="TEKRAR DENE"
      @eylem="siparisiYukle()"
    />

    <DurumKutusu
      v-else-if="!siparis"
      baslik="SİPARİŞ BULUNAMADI"
      aciklama="Bu numarayla sana ait bir sipariş yok."
    />

    <div v-else>
      <h1>{{ siparis.durum === 'İade edildi' ? 'SİPARİŞİN İADE EDİLDİ' : 'SİPARİŞİN ALINDI' }}</h1>
      <p class="no">Sipariş no: {{ siparis.id }}</p>

      <OrderLineItem
        v-for="(u, i) in siparis.urunler"
        :key="i"
        variant="detay"
        :gorsel="u.gorsel"
        :ad="u.ad"
        :beden="u.beden"
        :renk="u.renk"
        :adet="u.adet"
      >
        <BasePrice :deger="u.fiyat * u.adet" etiket="p" />
      </OrderLineItem>

      <div class="toplamlar">
        <SummaryRow v-if="siparis.altToplam !== undefined" variant="siparis" etiket="ALT TOPLAM" :deger="fiyatYaz(siparis.altToplam)" />
        <SummaryRow
          v-if="siparis.kargo !== undefined"
          variant="siparis"
          etiket="KARGO ÜCRETİ"
          :deger="siparis.kargo === 0 ? 'ÜCRETSİZ' : fiyatYaz(siparis.kargo)"
        />
        <SummaryRow variant="siparis" buyuk etiket="TOPLAM" :deger="fiyatYaz(siparis.toplam)" />
      </div>

      <div v-if="siparis.teslimat" class="bilgi">
        <h2>{{ siparis.teslimat.baslik }}</h2>
        <p>{{ siparis.adres.adSoyad }}</p>
        <p>{{ siparis.adres.adres }}</p>
      </div>

      <p v-if="siparis.iadeTarihi" class="durum">İADE TARİHİ: {{ new Date(siparis.iadeTarihi).toLocaleString('tr-TR', { dateStyle: 'medium', timeStyle: 'short' }) }}</p>
      <template v-if="siparis.durum === 'Hazırlanıyor'">
        <button type="button" class="beyaz iade" :disabled="iadeEdiliyor" @click="iadeEt">
          {{ iadeEdiliyor ? 'İADE EDİLİYOR...' : 'İADE ET' }}
        </button>
        <p v-if="iadeHata" class="hata">{{ iadeHata }}</p>
      </template>

      <div class="butonlar">
        <NuxtLink to="/siparislerim" class="beyaz">SİPARİŞLERİM</NuxtLink>
        <NuxtLink to="/" class="siyah">ALIŞVERİŞE DEVAM ET</NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sayfa {
  width: min(560px, calc(100% - 32px));
  margin: 0 auto;
  padding: 64px 0;
}

.soluk {
  display: flex;
  justify-content: center;
  color: var(--renk-soluk);
}

h1 {
  margin: 0 0 8px;
  font-size: 20px;
  font-weight: 700;
}

.no {
  margin: 0 0 28px;
  font-size: 11px;
  color: #777;
}

.toplamlar {
  padding: 16px 0;
  border-top: 1px solid var(--renk-kenar);
}

.bilgi {
  padding: 16px 0;
  border-top: 1px solid var(--renk-kenar);
}

.bilgi h2 {
  margin: 0 0 6px;
  font-size: 11px;
  font-weight: 700;
}

.bilgi p {
  margin: 0 0 3px;
  font-size: 11px;
}

.butonlar {
  display: flex;
  gap: 12px;
  margin-top: 28px;
}

.siyah,
.beyaz {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  height: 44px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.3px;
  text-decoration: none;
}

.siyah {
  background: #000;
  color: #fff;
}

.iade {
  width: 100%;
  margin-top: 20px;
  background: none;
  cursor: pointer;
}

.iade:disabled {
  border-color: #777;
  color: #777;
  cursor: default;
}

.durum {
  margin: 16px 0 0;
  font-size: 12px;
  font-weight: 700;
}

.hata {
  margin: 8px 0 0;
  font-size: 11px;
  color: #c00;
}

.beyaz {
  border: 1px solid #000;
  color: #000;
}

@media (max-width: 767px) {
  .sayfa {
    padding: var(--bosluk-xl) 0;
  }

  .no,
  .bilgi {
    overflow-wrap: anywhere;
  }

  .butonlar {
    flex-direction: column;
  }

  .siyah,
  .beyaz {
    flex: 0 0 auto;
    min-height: 44px;
  }
}
</style>