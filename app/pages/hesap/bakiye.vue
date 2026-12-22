<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'giris-gerekli' })

const kullanici = useKullaniciStore()
const siparisStore = useSiparisStore()

watch(
  () => kullanici.kullanici,
  (k) => {
    if (k) siparisStore.siparisleriGetir()
  },
  { immediate: true }
)

// Her siparişin ara toplamının %2'si bekleyen bakiye olarak yazılır
const bekleyenler = computed(() =>
  siparisStore.siparisler.map(s => ({
    id: s.id,
    tarih: s.tarih,
    tutar: Math.round((s.altToplam ?? s.toplam) * 2) / 100
  }))
)

const bekleyenToplam = computed(() => bekleyenler.value.reduce((t, b) => t + b.tutar, 0))

function tarihYaz(iso: string) {
  return new Date(iso).toLocaleDateString('tr-TR', { dateStyle: 'medium' })
}

useSayfaSeo({
  baslik: 'Bakiyem',
  aciklama: 'Bakiye ve bekleyen iade tutarları.',
  gizli: true
})
</script>

<template>
  <div>
    <div class="ozet">
      <p>ÜYELİK BAKİYESİ</p>
      <div>
        <b>0,00 TL</b>
        <span>{{ fiyatYaz(bekleyenToplam) }}<small>BEKLEYEN</small></span>
      </div>
    </div>

    <div class="baslik">
      <h2>BEKLEYEN BAKİYE</h2>
      <NuxtLink to="/sss" class="nedir">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M9.5 9a2.5 2.5 0 115 0c0 1.7-2.5 2-2.5 4M12 17v.5" />
        </svg>
        BU NEDİR?
      </NuxtLink>
    </div>

    <div v-if="bekleyenler.length === 0" class="bilgi">Şu anda bekleyen bakiyen yok</div>
    <ul v-else class="liste">
      <li v-for="b in bekleyenler" :key="b.id">
        <span>{{ tarihYaz(b.tarih) }} · Sipariş {{ b.id.slice(0, 6).toUpperCase() }}</span>
        <b>+{{ fiyatYaz(b.tutar) }}</b>
      </li>
    </ul>

    <h2 class="hareket">HAREKETLER</h2>
    <p class="bos">Henüz hesap hareketin yok.</p>

    <div class="sss">
      <h4>ÜYELİK PROGRAMI HAKKINDA AKLINA SORU MU TAKILDI?</h4>
      <p>Sık sorulan sorularımıza göz at</p>
      <NuxtLink to="/sss">SIK SORULAN SORULARA BAK</NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.ozet {
  padding: 22px 20px;
  border: 1px solid var(--renk-kenar);
}

.ozet p {
  margin: 0 0 14px;
  font-size: 13px;
  font-weight: 700;
}

.ozet > div {
  display: flex;
  align-items: flex-end;
  gap: 18px;
}

.ozet b {
  font-size: 32px;
}

.ozet span {
  display: flex;
  flex-direction: column;
  font-size: 13px;
  color: #777;
}

.ozet small {
  font-size: 9px;
}

.baslik {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 42px;
}

h2 {
  margin: 0;
  font-size: 15px;
  font-weight: 700;
}

.nedir {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 700;
  color: inherit;
  text-decoration: none;
}

.bilgi {
  margin-top: 18px;
  padding: 18px 14px;
  background: #f1f4f8;
  font-size: 11px;
}

.liste {
  margin: 18px 0 0;
  padding: 0;
  list-style: none;
}

.liste li {
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid var(--renk-kenar);
  font-size: 12px;
}

.hareket {
  margin-top: 48px;
}

.bos {
  margin: 18px 0 0;
  font-size: 12px;
  color: #777;
}

.sss {
  margin-top: 56px;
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
  .baslik,
  .liste li {
    flex-wrap: wrap;
    gap: var(--bosluk-s);
  }

  .liste li > span {
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .sss a {
    min-height: 44px;
  }
}
</style>