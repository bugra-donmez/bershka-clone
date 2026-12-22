<script setup lang="ts">
import type { Adim } from '~/types/odeme'

definePageMeta({ layout: 'odeme', middleware: ['giris-gerekli', 'sepet-dolu'] })

const kullaniciStore = useKullaniciStore()
const sepet = useSepetStore()
const odeme = useOdemeStore()
const adresStore = useAdresStore()

// Sayfaya her girişte akış baştan başlar
odeme.sifirla()

watch(
  () => kullaniciStore.kullanici,
  (k) => {
    if (k) adresStore.yukle()
  },
  { immediate: true }
)

const GRUP: Record<Adim, number> = { gonderi: 1, adres: 1, odeme: 2, kart: 2, ozet: 3 }
const grup = computed(() => GRUP[odeme.adim])

// Sadece geride kalan adıma tıklanabilir
function adimaGit(g: number) {
  if (g >= grup.value) return
  odeme.adim = g === 1 ? 'gonderi' : 'odeme'
}

const yil = new Date().getFullYear()

useSayfaSeo({
  baslik: 'Ödeme',
  aciklama: 'Teslimat ve ödeme adımlarını tamamla.',
  gizli: true
})
</script>

<template>
  <p v-if="!sepet.hazir || !kullaniciStore.hazir" class="bos">Yükleniyor...</p>

  <p v-else-if="sepet.liste.length === 0 && !odeme.bitti" class="bos">
    Sepetin boş. <NuxtLink to="/urunler">Ürünlere göz at</NuxtLink>
  </p>

  <div v-else class="duzen">
    <section class="sol">
      <div class="icerik">
        <nav class="adimlar" aria-label="Ödeme adımları">
          <button type="button" :class="{ aktif: grup >= 1 }" @click="adimaGit(1)">GÖNDERİ YÖNTEMİ</button>
          <span>›</span>
          <button type="button" :class="{ aktif: grup >= 2 }" @click="adimaGit(2)">ÖDEME YÖNTEMİ</button>
          <span>›</span>
          <button type="button" :class="{ aktif: grup >= 3 }">ÖZET</button>
        </nav>

        <CheckoutDelivery v-if="odeme.adim === 'gonderi'" />
        <CheckoutAddress v-else-if="odeme.adim === 'adres'" />
        <CheckoutPayment v-else-if="odeme.adim === 'odeme' || odeme.adim === 'kart'" />
        <CheckoutReview v-else />
      </div>

      <footer>
        <div class="linkler">
          <BaseLink to="/kullanim-kosullari" target="_blank">SATIN ALMA ŞARTLARI VE KOŞULLARI</BaseLink>
          <BaseLink to="/kullanim-kosullari" target="_blank">#KOMBİNİM ŞARTLAR VE KOŞULLARI</BaseLink>
          <BaseLink to="/gizlilik" target="_blank">GİZLİLİK POLİTİKASI</BaseLink>
          <BaseLink to="/gizlilik" target="_blank">ÇEREZLER POLİTİKASI</BaseLink>
        </div>
        <span>© {{ yil }} BERSHKA</span>
      </footer>
    </section>

    <CheckoutSummary />
  </div>
</template>

<style scoped>
.bos {
  padding: 64px 24px;
  text-align: center;
  font-size: 13px;
}

.bos a {
  color: #000;
}

.duzen {
  display: grid;
  grid-template-columns: 1fr 340px;
  min-height: calc(100vh - 36px);
}

.sol {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.icerik {
  display: flex;
  flex: 1;
  flex-direction: column;
  width: min(520px, calc(100% - 32px));
  margin: 0 auto;
  padding-top: 50px;
}

.adimlar {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 20px;
}

.adimlar button {
  padding: 0;
  border: none;
  background: none;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.3px;
  color: #aaa;
  cursor: default;
}

.adimlar button.aktif {
  color: #000;
}

.adimlar span {
  font-size: 11px;
  color: #000;
}

footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 28px;
  border-top: 1px solid var(--renk-kenar);
  font-size: 8px;
  font-weight: 700;
}

.linkler {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 22px;
}

.linkler a {
  color: #000;
  text-decoration: none;
}

/* Küçük ekran: tek sütun; sıra form, sipariş özeti, alt bağlantılar */
@media (max-width: 1023px) {
  .bos a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
  }

  .duzen {
    display: flex;
    flex-direction: column;
    min-height: 0;
  }

  .sol {
    display: contents;
  }

  .icerik {
    order: 1;
    padding-top: var(--bosluk-m);
  }

  .duzen > .sutun {
    order: 2;
  }

  .adimlar {
    flex-wrap: wrap;
    gap: var(--bosluk-4) var(--bosluk-10);
  }

  .adimlar button {
    min-height: 44px;
  }

  footer {
    order: 3;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--bosluk-s);
    padding: var(--bosluk-m);
    font-size: var(--yazi-11);
  }

  .linkler {
    flex-direction: column;
    gap: 0;
  }

  .linkler a {
    display: flex;
    align-items: center;
    min-height: 44px;
  }
}
</style>