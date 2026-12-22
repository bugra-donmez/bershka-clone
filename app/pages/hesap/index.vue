<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'giris-gerekli' })

const kullanici = useKullaniciStore()
const profil = useProfilStore()

const adSoyad = computed(() => {
  const p = profil.profil
  const tam = `${p.ad} ${p.soyad}`.trim() || kullanici.kullanici?.ad || kullanici.kullanici?.email?.split('@')[0] || ''
  return tam.toLocaleUpperCase('tr')
})

const yilDonumu = computed(() => {
  const d = new Date()
  return `${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getFullYear()).slice(2)}`
})

const kartlar = [
  { yazi: "UYGULAMADAKİ İLK ALIŞVERİŞİNDE %4 CASHBACK", renk: '#8a7b6d' },
  { yazi: 'TÜM ALIŞVERİŞLERİNDE %2 CASHBACK', renk: '#c9c9c9' },
  { yazi: 'DOĞUM GÜNÜNÜZDE 250 TL', renk: '#34456b' },
  { yazi: 'HER YIL İÇİN ÖZEL AVANTAJLAR', renk: '#c7b7a3' }
]

useSayfaSeo({
  baslik: 'Hesabım',
  aciklama: 'Hesap özeti ve kısayollar.',
  gizli: true
})
</script>

<template>
  <div>
    <div class="ust">
      <div class="kart">
        <div class="kart-ust">
          <div>
            <b class="logo">ÜYELİK PROGRAMI <BaseDot renk="#fff" :boyut="18" /></b>
            <p class="slogan">KARŞILIĞINI VEREN BİR HESAP</p>
          </div>
          <BaseQr :tohum="kullanici.kullanici?.uid ?? ''" />
        </div>

        <div class="kart-alt">
          <p class="et">BAKİYENİZ</p>
          <p class="tutar">0,00 TL</p>
          <div class="satir">
            <b>{{ adSoyad }}</b>
            <span>ÜYELİK YIL DÖNÜMÜ {{ yilDonumu }}</span>
          </div>
        </div>
      </div>

      <div class="birikim">
        <h2>ALIŞVERİŞLERİNLE BAKİYE BİRİKTİR</h2>
        <p>Para iadesi biriktirmeye başlamak için ilk alışverişini gerçekleştir</p>
        <NuxtLink to="/">ALIŞVERİŞE BAŞLA</NuxtLink>
      </div>
    </div>

    <h3>DAHA FAZLA BAKİYE ELDE ETMEK Mİ İSTİYORSUN?</h3>
    <div class="seritler">
      <div v-for="k in kartlar" :key="k.yazi" class="avantaj" :style="{ background: k.renk }">
        <span>{{ k.yazi }}</span>
      </div>
    </div>

    <div class="sss">
      <h4>ÜYELİK PROGRAMI HAKKINDA AKLINA SORU MU TAKILDI?</h4>
      <p>Sık sorulan sorularımıza göz at</p>
      <NuxtLink to="/sss">SIK SORULAN SORULARA BAK</NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.ust {
  display: grid;
  grid-template-columns: 328px 1fr;
  gap: 24px;
  max-width: 870px;
}

.kart {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 202px;
  padding: 16px 12px 14px;
  border-radius: 8px;
  background: var(--renk-mavi);
  color: #fff;
}

.kart-ust {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 24px;
  letter-spacing: -1px;
}

.slogan {
  margin: 4px 0 0;
  font-size: 7px;
  font-weight: 700;
}

.et {
  margin: 0;
  font-size: 7px;
  font-weight: 700;
}

.tutar {
  margin: 4px 0 18px;
  font-size: 16px;
  font-weight: 700;
}

.satir {
  display: flex;
  justify-content: space-between;
  font-size: 8px;
  font-weight: 700;
}

.birikim {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: #ebebff;
  text-align: center;
}

.birikim h2 {
  margin: 0 0 14px;
  font-size: 16px;
  font-weight: 700;
}

.birikim p {
  margin: 0 0 22px;
  font-size: 12px;
}

.birikim a {
  display: inline-flex;
  align-items: center;
  height: 48px;
  padding: 0 16px;
  background: var(--renk-mavi);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  text-decoration: none;
}

h3 {
  margin: 64px 0 18px;
  font-size: 12px;
  font-weight: 700;
}

.seritler {
  display: flex;
  gap: 12px;
  margin-right: -64px;
  overflow-x: auto;
  scrollbar-width: none;
}

.seritler::-webkit-scrollbar {
  display: none;
}

.avantaj {
  position: relative;
  flex: 0 0 282px;
  height: 376px;
}

.avantaj span {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  padding: 20px 12px 14px;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.35));
  font-size: 15px;
  font-weight: 700;
  line-height: 1.3;
  color: #fff;
}

.sss {
  max-width: 870px;
  margin-top: 32px;
  padding: 18px 16px 20px;
  background: #f4f4f4;
}

.sss h4 {
  margin: 0 0 8px;
  font-size: 12px;
  font-weight: 700;
}

.sss p {
  margin: 0 0 14px;
  font-size: 11px;
}

.sss a {
  display: inline-flex;
  align-items: center;
  height: 34px;
  padding: 0 12px;
  border: 1px solid #000;
  background: #fff;
  font-size: 12px;
  font-weight: 700;
  color: #000;
  text-decoration: none;
}

@media (max-width: 1023px) {
  .seritler {
    margin-right: 0;
  }

  .birikim a,
  .sss a {
    min-height: 44px;
  }

  h3 {
    margin-top: var(--bosluk-xl);
  }
}

@media (max-width: 767px) {
  .ust {
    grid-template-columns: minmax(0, 1fr);
  }

  .kart-alt .satir {
    flex-wrap: wrap;
    gap: var(--bosluk-4);
  }

  .avantaj {
    flex-basis: 220px;
    height: 290px;
  }
}
</style>