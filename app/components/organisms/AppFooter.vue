<script setup lang="ts">
const route = useRoute()
const yil = new Date().getFullYear()

const kadin = computed(() => route.path.startsWith('/kadin'))

const kategoriler = computed(() =>
  kadin.value
    ? [
        { ad: 'CEKET', yol: '/kadin/ceket' },
        { ad: 'ELBİSE VE TULUM', yol: '/kadin/elbise-ve-tulum' },
        { ad: 'JEAN', yol: '/kadin/jean' },
        { ad: 'PANTOLON', yol: '/kadin/pantolon' },
        { ad: 'TİŞÖRT', yol: '/kadin/tisort' },
        { ad: 'SWEATSHIRT', yol: '/kadin/sweatshirt' },
        { ad: 'AYAKKABI', yol: '/kadin/ayakkabi' }
      ]
    : [
        { ad: 'CEKET', yol: '/erkek/ceket' },
        { ad: 'JEAN', yol: '/erkek/jean' },
        { ad: 'PANTOLON', yol: '/erkek/pantolon' },
        { ad: 'TİŞÖRT', yol: '/erkek/tisort' },
        { ad: 'SWEATSHIRT', yol: '/erkek/sweatshirt' },
        { ad: 'T-SHİRT VE POLO YAKA T-SHİRT', yol: '/erkek/tisort' },
        { ad: 'AYAKKABI', yol: '/erkek/ayakkabi' }
      ]
)

const yardim = [
  'ONLİNE SATIN AL',
  'ÖDEMELER',
  'GÖNDERİLER VE SİPARİŞ TAKİBİ',
  'İADELER',
  'MİSAFİR OLARAK İADE ET',
  'HEDİYE KARTI',
  'MAĞAZA FİŞİ ARA',
  'MİSAFİR OLARAK SATIN ALIN',
  'ÜYELİK PROGRAMI',
  'MAĞAZADA WİFİ BAĞLANTISI',
  'KULLANICI KAYDIMI SİL'
]

const biz = ['BERSHKA HAKKINDA', 'BİZİMLE ÇALIŞ', 'MAĞAZALARIMIZ', 'MARKALAR', 'KAMPANYALAR']

// Sayfası olan girişler; diğerleri düz yazı olarak çizilir
const sayfaYollari: Record<string, string> = {
  'ONLİNE SATIN AL': '/sss',
  'ÖDEMELER': '/sss',
  'GÖNDERİLER VE SİPARİŞ TAKİBİ': '/hesap/siparislerim',
  'MİSAFİR OLARAK İADE ET': '/iade-kosullari',
  'ÜYELİK PROGRAMI': '/hesap',
  'KULLANICI KAYDIMI SİL': '/gizlilik',
  '#KOMBİNİM ŞARTLAR VE KOŞULLARI': '/kullanim-kosullari',
  'ÇEREZLER POLİTİKASI': '/gizlilik',
  'İADELER': '/iade-kosullari',
  'BERSHKA HAKKINDA': '/hakkimizda',
  'MARKALAR': '/markalar',
  'KAMPANYALAR': '/kampanyalar',
  'SATIN ALMA ŞARTLARI VE KOŞULLARI': '/kullanim-kosullari',
  'GİZLİLİK POLİTİKASI': '/gizlilik'
}

const sosyal = ['IG', 'FB', 'X', 'TT', 'SC', 'YT', 'PN', 'SP']

const yasal = [
  'SATIN ALMA ŞARTLARI VE KOŞULLARI',
  '#KOMBİNİM ŞARTLAR VE KOŞULLARI',
  'GİZLİLİK POLİTİKASI',
  'ÇEREZLER POLİTİKASI',
  'RESMİ ŞİRKET DATALARI',
  'ÇEREZ AYARLARI',
  'SİTE HARİTASI',
  'TEDARİK ZİNCİRİ ŞEFFAFLIK BEYANI 2025',
  'YAPAY ZEKA KULLANIMI'
]
</script>

<template>
  <footer class="footer">
    <div class="ust">
      <div class="yardim-kutu">
        <h3>YARDIMA İHTİYACIN VAR MI?</h3>

        <BaseLink to="/iletisim" class="mesaj">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-3.8-1z" />
          </svg>
          MESAJLA DESTEK
        </BaseLink>

        <div class="iletisim">
          <p class="baslik soluk">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <rect x="3" y="4" width="18" height="13" />
              <path d="M8 21l3-4" />
            </svg>
            SOHBETİ BAŞLAT
            <span class="dis">SERVİS DIŞI</span>
          </p>
          <p class="saat">PAZARTESİ İLE CUMA ARASI VE 10:00 İLE 18:00 ARASI.</p>
        </div>

        <div class="iletisim">
          <p class="baslik soluk">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <path d="M6 3l3 4-2 2a12 12 0 006 6l2-2 4 3-1 3a3 3 0 01-3 1A16 16 0 013 7a3 3 0 011-3z" />
            </svg>
            ARA 00800 448828852
            <span class="dis">SERVİS DIŞI</span>
          </p>
          <p class="saat">PAZARTESİ İLE CUMA ARASI VE 10:00 İLE 17:00 ARASI.</p>
        </div>
      </div>

      <div class="kolon">
        <h3>YARDIM</h3>
        <template v-for="y in yardim" :key="y">
          <NuxtLink v-if="sayfaYollari[y]" :to="sayfaYollari[y]">{{ y }}</NuxtLink>
          <BaseLink v-else>{{ y }}</BaseLink>
        </template>
      </div>

      <div class="kolon">
        <h3>BİZ KİMİZ</h3>
        <template v-for="b in biz" :key="b">
          <NuxtLink v-if="sayfaYollari[b]" :to="sayfaYollari[b]">{{ b }}</NuxtLink>
          <BaseLink v-else>{{ b }}</BaseLink>
        </template>
      </div>

      <div class="kolon">
        <h3>İLGİNİ ÇEKEBİLİR</h3>
        <NuxtLink v-for="k in kategoriler" :key="k.ad" :to="k.yol">{{ k.ad }}</NuxtLink>
      </div>

      <div class="sosyal">
        <BaseLink v-for="s in sosyal" :key="s" :aria-label="s">{{ s }}</BaseLink>
      </div>
    </div>

    <div class="alt">
      <div class="yasal">
        <template v-for="y in yasal" :key="y">
          <NuxtLink v-if="sayfaYollari[y]" :to="sayfaYollari[y]">{{ y }}</NuxtLink>
          <BaseLink v-else>{{ y }}</BaseLink>
        </template>
      </div>

      <div class="sag">
        <span class="dil">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
          </svg>
          TURKEY | TÜRKÇE
        </span>
        <span>© {{ yil }} BERSHKA</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: 0;
  border-top: 1px solid var(--renk-kenar);
  color: #000;
}

.ust {
  display: grid;
  grid-template-columns: 564fr 361fr 288fr 367fr 260fr;
  padding: 56px 40px 36px;
}

h3 {
  margin: 0 0 28px;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.2px;
}

.kolon a,
.kolon .pasif {
  display: block;
  font-size: 13px;
  line-height: 42px;
  color: #000;
  text-decoration: none;
}

.kolon a:hover,
.yasal a:hover {
  text-decoration: underline;
}

.yardim-kutu {
  max-width: 417px;
  padding-right: 20px;
}

.mesaj {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
  padding: 10px 0 16px;
  border-bottom: 1px solid var(--renk-kenar);
  font-size: 13px;
  font-weight: 700;
  color: #000;
  text-decoration: none;
}

.iletision,
.iletisim {
  padding-bottom: 16px;
  border-bottom: 1px solid var(--renk-kenar);
  margin-bottom: 16px;
}

.iletisim .baslik {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 0 8px;
  font-size: 13px;
  font-weight: 700;
}

.soluk {
  color: #999;
}

.dis {
  font-size: 11px;
  font-weight: 700;
  color: #a8741a;
}

.saat {
  margin: 0;
  font-size: 13px;
  color: #777;
}

.sosyal {
  display: grid;
  grid-template-columns: repeat(5, 30px);
  gap: 20px;
  align-content: start;
  justify-content: start;
}

.sosyal .pasif {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #000;
  color: #fff;
  font-size: 9px;
  font-weight: 700;
  text-decoration: none;
}

.alt {
  display: flex;
  justify-content: space-between;
  gap: 40px;
  padding: 26px 40px 34px;
  border-top: 1px solid var(--renk-kenar);
}

.yasal {
  display: flex;
  flex-wrap: wrap;
  gap: 14px 25px;
  max-width: 1100px;
}

.yasal a,
.yasal .pasif {
  font-size: 12px;
  font-weight: 700;
  color: #000;
  text-decoration: none;
}

.sag {
  display: flex;
  flex: 0 0 auto;
  align-items: flex-start;
  gap: 30px;
  font-size: 12px;
  font-weight: 700;
}

.dil {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

/* ---- Tablet: iki sütun ---- */
@media (min-width: 768px) and (max-width: 1023px) {
  .ust {
    grid-template-columns: 1fr 1fr;
    gap: 0 var(--bosluk-xl);
    padding: 40px var(--bosluk-l) var(--bosluk-l);
  }

  .yardim-kutu {
    grid-column: 1 / -1;
    max-width: none;
    padding-right: 0;
  }

  .sosyal {
    grid-column: 1 / -1;
    margin-top: var(--bosluk-l);
  }

  .alt {
    flex-wrap: wrap;
    padding: var(--bosluk-l);
  }
}

/* ---- Mobil: tek sütun, 44px dokunma hedefi ---- */
@media (max-width: 767px) {
  .ust {
    grid-template-columns: minmax(0, 1fr);
    padding: var(--bosluk-xl) var(--bosluk-m) var(--bosluk-l);
  }

  .yardim-kutu {
    max-width: none;
    padding-right: 0;
  }

  h3 {
    margin-bottom: var(--bosluk-m);
  }

  .kolon {
    margin-top: var(--bosluk-l);
  }

  .kolon a,
  .kolon .pasif {
    min-height: 44px;
    line-height: 44px;
  }

  .mesaj {
    min-height: 44px;
  }

  .sosyal {
    grid-template-columns: repeat(4, 44px);
    gap: var(--bosluk-12);
    margin-top: var(--bosluk-l);
  }

  .sosyal .pasif {
    width: 44px;
    height: 44px;
  }

  .alt {
    flex-direction: column;
    gap: var(--bosluk-l);
    padding: var(--bosluk-l) var(--bosluk-m);
  }

  .yasal {
    flex-direction: column;
    gap: 0;
  }

  .yasal a,
  .yasal .pasif {
    display: flex;
    align-items: center;
    min-height: 44px;
    overflow-wrap: anywhere;
  }

  .sag {
    flex-direction: column;
    gap: var(--bosluk-12);
  }
}
</style>