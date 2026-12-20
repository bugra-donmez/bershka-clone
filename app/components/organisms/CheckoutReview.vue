<script setup lang="ts">
import { TESLIMAT_SECENEKLERI, teslimMetni } from '~/utils/teslimat'
import { StokYetersiz } from '~/stores/siparis'

const odeme = useOdemeStore()
const sepet = useSepetStore()
const adresStore = useAdresStore()
const kullanici = useKullaniciStore()
const siparisStore = useSiparisStore()
const { alt, kargo, toplam } = useOdemeToplam()

const fatura = ref(false)
const kabul = ref(false)
const hata = ref('')
const yukleniyor = ref(false)

const teslimat = computed(() => TESLIMAT_SECENEKLERI.find(t => t.anahtar === odeme.yontem))
const adres = computed(() => adresStore.liste.find(a => a.id === odeme.adresId))
const kartFormu = computed(() => odeme.kartBilgisi?.tur === 'kart' || odeme.kartBilgisi?.tur === 'troy')
const birikecek = computed(() => Math.round(alt.value * 2) / 100)

const taksitSecenekleri = computed(() => [
  { deger: 'tek', ad: 'Tek Çekim Ödeme' },
  { deger: '3', ad: `3 Taksit (3 x ${fiyatYaz(toplam.value / 3)})` }
])

// Kalemden sonra gösterilecek "düzenle" yönlendirmesi
function adresDuzenle() {
  odeme.adim = odeme.yontem === 'standart' ? 'adres' : 'gonderi'
}

async function siparisOlustur() {
  hata.value = ''

  if (!kabul.value) {
    hata.value = 'Devam etmek için şartları kabul etmelisin.'
    return
  }
  if (!teslimat.value || !odeme.kartBilgisi) {
    hata.value = 'Eksik bilgi var, adımları kontrol et.'
    return
  }

  const standart = odeme.yontem === 'standart'
  const a = adres.value
  const m = odeme.magaza

  if (standart && !a) {
    hata.value = 'Teslimat adresi seçilmemiş.'
    return
  }

  const ad = kullanici.kullanici?.ad || kullanici.kullanici?.email?.split('@')[0] || 'Alıcı'

  yukleniyor.value = true
  try {
    // Gerçek ödeme gibi hissettirmek için kısa bekleme
    await new Promise(r => setTimeout(r, 1500))

    const id = await siparisStore.siparisVer({
      kalemler: sepet.liste,
      adres:
        standart && a
          ? {
              adSoyad: `${a.ad} ${a.soyad}`,
              telefon: `${a.telKod} ${a.telefon}`,
              sehir: a.sehir,
              adres: [a.sokak, a.katDaire, `${a.postaKodu} ${a.mahalle}`].filter(Boolean).join(', ')
            }
          : {
              adSoyad: ad,
              telefon: '',
              sehir: 'Mağazadan teslim',
              adres: m ? `${m.ad} - ${m.adres}` : ''
            },
      altToplam: alt.value,
      kargo: kargo.value,
      toplam: toplam.value,
      teslimat: {
        yontem: teslimat.value.anahtar,
        baslik: teslimat.value.baslik,
        ucret: kargo.value,
        magaza: m ? m.ad : null
      },
      odeme: {
        tur: odeme.kartBilgisi.tur,
        marka: odeme.kartBilgisi.marka,
        taksit: odeme.taksit === '3' ? 3 : 1
      }
    })

    // Sepet boşalınca sayfa "sepetin boş" göstermesin
    odeme.bitti = true
    sepet.temizle()
    // Stok düştü: ürün verisi yenilensin
    await refreshNuxtData().catch(() => {})
    await navigateTo(`/siparis-alindi/${id}`)
  } catch (e: any) {
    if (e instanceof StokYetersiz) {
      hata.value = `Stokta yok: ${e.urunAd} / ${e.beden}`
      await refreshNuxtData().catch(() => {})
    } else {
      hata.value = 'Sipariş oluşturulamadı: ' + e.message
    }
  } finally {
    yukleniyor.value = false
  }
}
</script>

<template>
  <div class="ck-adim">
    <h1 class="ck-baslik">SİPARİŞİNE GÖZ AT</h1>

    <div class="mmbrs">
      <IkonNokta :boyut="16" />
      MMBRS Bakiyende {{ fiyatYaz(birikecek) }} birikecek
    </div>

    <section v-if="teslimat" class="blok">
      <div>
        <h2>{{ teslimat.baslik }}</h2>
        <p>{{ teslimMetni(teslimat) }}</p>
        <p>{{ kargo === 0 ? 'ÜCRETSİZ' : fiyatYaz(kargo) }}</p>
      </div>
      <button type="button" class="kalem" aria-label="Düzenle" @click="odeme.adim = 'gonderi'">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M4 20l4-1 11-11-3-3L5 16l-1 4z" />
        </svg>
      </button>
    </section>

    <section class="blok">
      <div v-if="odeme.yontem === 'standart' && adres">
        <h2>{{ `${adres.sokak} ${adres.katDaire}`.trim().toLocaleUpperCase('tr') }}</h2>
        <p>{{ adres.postaKodu }} {{ adres.mahalle }} / {{ adres.sehir }}</p>
        <p>{{ adres.ad }} {{ adres.soyad }} {{ adres.telKod }} {{ adres.telefon }}</p>
      </div>
      <div v-else-if="odeme.magaza">
        <h2>{{ odeme.magaza.ad }}</h2>
        <p>{{ odeme.magaza.adres }}</p>
      </div>
      <button type="button" class="kalem" aria-label="Düzenle" @click="adresDuzenle">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M4 20l4-1 11-11-3-3L5 16l-1 4z" />
        </svg>
      </button>
    </section>

    <section v-if="odeme.kartBilgisi" class="blok kart-blok">
      <div class="kart-ust">
        <div>
          <span class="marka">{{ odeme.kartBilgisi.marka }}</span>
          <span class="no">•••• {{ odeme.kartBilgisi.son4 }}</span>
        </div>
        <button type="button" class="kalem" aria-label="Düzenle" @click="odeme.adim = 'odeme'">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M4 20l4-1 11-11-3-3L5 16l-1 4z" />
          </svg>
        </button>
      </div>

      <div v-if="kartFormu" class="taksit">
        <FormSecim v-model="odeme.taksit" etiket="ÖDEME YÖNTEMİ" :secenekler="taksitSecenekleri" />
      </div>
    </section>

    <h3 class="yasal-baslik">YASAL BÖLÜMLER</h3>

    <details class="yasal">
      <summary>SATIN ALMA ŞARTLARI VE KOŞULLARI</summary>
      <p>Bu bölüm projede örnek metindir.</p>
    </details>
    <details class="yasal">
      <summary>MESAFELİ SATIŞ SÖZLEŞMESİ</summary>
      <p>Bu bölüm projede örnek metindir.</p>
    </details>
    <details class="yasal">
      <summary>İPTAL POLİTİKASI</summary>
      <p>Bu bölüm projede örnek metindir.</p>
    </details>
    <a href="#" class="yasal link" @click.prevent>
      GİZLİLİK POLİTİKASI
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <path d="M4 12h16M14 6l6 6-6 6" />
      </svg>
    </a>

    <label class="onay">
      <input v-model="fatura" type="checkbox" />
      <span>Fatura talep et</span>
    </label>

    <label class="onay">
      <input v-model="kabul" type="checkbox" />
      <span>
        Kabul ediyorum:
        <a href="#" @click.prevent>Şartlar ve Koşullar</a> -
        <a href="#" @click.prevent>Mesafeli Satış Sözleşmesi</a> -
        <a href="#" @click.prevent>İptal Politikası</a> -
        <a href="#" @click.prevent>Gizlilik Politikası</a>
      </span>
    </label>

    <p v-if="hata" class="hata">{{ hata }}</p>

    <div class="ck-alt">
      <BaseButton variant="metin" @click="odeme.adim = 'odeme'">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M20 12H4M10 6l-6 6 6 6" />
        </svg>
        ÖDEME YÖNTEMİNE DÖN
      </BaseButton>
      <BaseButton variant="devam" class="ck-sag ode" :disabled="yukleniyor" @click="siparisOlustur">
        {{ yukleniyor ? 'ÖDEME İŞLENİYOR...' : 'ÖDE VE SİPARİŞİNİ OLUŞTUR' }}
      </BaseButton>
    </div>
  </div>
</template>

<style scoped>
.mmbrs {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
  padding: 13px 14px;
  background: #ebebff;
  font-size: 10px;
}

.blok {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 0;
  border-top: 1px solid var(--renk-kenar);
}

.blok h2 {
  margin: 0 0 5px;
  font-size: 10px;
  font-weight: 700;
}

.blok p {
  margin: 0 0 3px;
  font-size: 9px;
}

.kalem {
  padding: 0;
  border: none;
  background: none;
  color: #000;
  cursor: pointer;
}

.kart-blok {
  flex-direction: column;
  gap: 12px;
}

.kart-ust {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.marka {
  display: inline-block;
  margin-right: 10px;
  padding: 1px 5px;
  border: 1px solid #1a1ab4;
  font-size: 9px;
  font-weight: 700;
  color: #1a1ab4;
}

.no {
  font-size: 11px;
}

.taksit {
  width: 100%;
}

.yasal-baslik {
  margin: 28px 0 12px;
  font-size: 10px;
  font-weight: 700;
}

.yasal {
  border-top: 1px solid var(--renk-kenar);
  font-size: 10px;
  font-weight: 700;
}

.yasal summary {
  padding: 14px 0;
  list-style: none;
  cursor: pointer;
}

.yasal summary::-webkit-details-marker {
  display: none;
}

.yasal summary::after {
  content: '⌄';
  float: right;
  font-size: 14px;
  line-height: 1;
}

.yasal[open] summary::after {
  content: '⌃';
}

.yasal p {
  margin: 0 0 14px;
  font-weight: 400;
  color: #555;
}

.yasal.link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 0;
  border-bottom: 1px solid var(--renk-kenar);
  color: #000;
  text-decoration: none;
}

.onay {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-top: 18px;
  font-size: 10px;
  line-height: 1.5;
  cursor: pointer;
}

.onay input {
  flex: 0 0 auto;
  width: 14px;
  height: 14px;
  margin: 1px 0 0;
  accent-color: #000;
}

.onay a {
  color: #000;
}

.hata {
  margin: 14px 0 0;
  font-size: 11px;
  color: var(--renk-hata);
}

.ck-sag.ode {
  min-width: 190px;
}
</style>