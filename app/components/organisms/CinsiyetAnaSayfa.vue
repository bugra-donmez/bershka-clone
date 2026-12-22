<script setup lang="ts">
import type { HeroSlayt } from '~/types/anasayfa'
import { ERKEK_VITRIN, KADIN_VITRIN } from '~/utils/menu'

const props = defineProps<{ cinsiyet: 'kadin' | 'erkek' }>()

const arayuz = useArayuzStore()
const kullanici = useKullaniciStore()

// Gerçek görseller gelince bu adresleri değiştirmen yeter (örn. '/gorseller/ozel-fiyatlar.jpg')
const OZEL_GORSEL = 'https://placehold.co/1896x842/555555/dddddd?text=OZEL+FIYATLAR'
const UYELIK_GORSEL = 'https://placehold.co/1895x713/2a4aa8/ffffff?text=UYELIK'

const vitrin = computed(() => (props.cinsiyet === 'kadin' ? KADIN_VITRIN : ERKEK_VITRIN))
// Düz renk yer tutucu (görsel üstünde yazı yok)
const duzGorsel = (boyut: string, renk: string) => `https://placehold.co/${boyut}/${renk}/${renk}?text=+`

// Kutular siyah ve beyaz zemin dönüşümlü
const vitrinGorsel = (i: number) => duzGorsel('600x750', i % 2 === 0 ? '111111' : 'f4f4f4')

const HUCRE_TONLARI = ['d9d5cf', '4b4b4f', 'bfc4c9', '6f6a64', '9aa4ad', 'e4e1dc', '7d6e62']

function hucreler(kayma: number) {
  return Array.from({ length: 14 }, (_, i) =>
    duzGorsel('264x362', HUCRE_TONLARI[(i * 3 + kayma) % HUCRE_TONLARI.length] ?? '999999')
  )
}

// Kadın: 7x2 görsel ızgarası. Erkek: tek geniş görsel.
const slaytlar = computed<HeroSlayt[]>(() =>
  props.cinsiyet === 'kadin'
    ? [
        { anahtar: 'yeni', etiket: 'KADIN KOLEKSİYONU', baslik: 'YENİ SEZON', hedef: '/kadin/yeni', hucreler: hucreler(0) },
        { anahtar: 'jean', etiket: 'HER GÜNE UYAN', baslik: 'JEAN ZAMANI', hedef: '/kadin/jean', hucreler: hucreler(2) },
        { anahtar: 'ceket', etiket: 'SERİN HAVALAR', baslik: 'CEKETLER', hedef: '/kadin/ceket', hucreler: hucreler(4) }
      ]
    : [
        { anahtar: 'yeni', baslik: 'YENİ SEZON', hedef: '/erkek/yeni', gorsel: duzGorsel('1848x724', '6e6862') },
        { anahtar: 'ayakkabi', baslik: 'BOT MEVSİMİ', hedef: '/erkek/ayakkabi', gorsel: duzGorsel('1848x724', '8c8c90') },
        { anahtar: 'mont', baslik: 'KAT KAT SICAK', hedef: '/erkek/mont', gorsel: duzGorsel('1848x724', '3f434a') }
      ]
)

const stiller = computed(() =>
  props.cinsiyet === 'kadin'
    ? ['PARTİ', 'SOKAK', 'RAHAT', 'GÜNLÜK']
    : ['SOKAK', 'DENİM', 'GÜNLÜK', 'SPOR']
)
const stilRenkleri = ['8a7a68', '5a5f66', '7d8a99', '9a9a9a']
const stilGorsel = (i: number) => duzGorsel('600x750', stilRenkleri[i % 4] ?? '999999')

const daireler = [140, 140, 280, 280]

async function programaKatil() {
  if (kullanici.kullanici) await navigateTo('/hesap')
  else arayuz.hesapAc('kayit')
}

// Bülten
const aboneAcik = ref(false)
const email = ref('')
const aboneDurum = ref<'' | 'hata' | 'tamam'>('')

function aboneOl() {
  aboneDurum.value = /^\S+@\S+\.\S+$/.test(email.value.trim()) ? 'tamam' : 'hata'
}
</script>

<template>
  <div>
    <HeroBanner :slaytlar="slaytlar" :otomatik="cinsiyet === 'kadin'" />

    <!-- Kategori görselleri -->
    <section class="vitrin">
      <KategoriKutusu
        v-for="(k, i) in vitrin"
        :key="k.slug"
        :ad="k.ad"
        :hedef="`/${cinsiyet}/${k.slug}`"
        :gorsel="vitrinGorsel(i)"
      />
    </section>

    <!-- Özel fiyatlar -->
    <NuxtLink :to="`/${cinsiyet}/ozel-fiyatlar`" class="ozel">
      <BaseImage :src="OZEL_GORSEL" alt="Özel fiyatlar" blok />
      <span class="kutu">ÖZEL FİYATLAR</span>
    </NuxtLink>

    <!-- Stil bölümü -->
    <section class="stil">
      <h2>STİLİNİ KEŞFET</h2>

      <div class="stil-grid">
        <BaseLink v-for="(s, i) in stiller" :key="s" class="stil-kart">
          <BaseImage :src="stilGorsel(i)" :alt="s" blok />
          <span>{{ s }}</span>
        </BaseLink>
      </div>

      <div class="stil-alt">
        <button type="button">BÜTÜN KOMBİNLERİ GÖR</button>
      </div>
    </section>

    <!-- Üyelik programı -->
    <section class="uyelik">
      <BaseImage :src="UYELIK_GORSEL" alt="Üyelik programı" blok />

      <div class="uyelik-icerik">
        <div class="logo">
          ÜYELİK PROGRAMI
          <BaseDot renk="#fff" :boyut="56" />
        </div>
        <p>BENZERSİZ DENEYİMLERE ÖZEL ERİŞİMİN.</p>
        <button type="button" @click="programaKatil">PROGRAMA KATILIN</button>
      </div>
    </section>

    <!-- Müzik köşesi -->
    <BaseLink class="muzik">
      <div class="muzik-yazi">
        <span>MÜZİK</span>
        <span>KÖŞESİ</span>
      </div>

      <div class="daireler">
        <span v-for="(d, i) in daireler" :key="i" :style="{ width: d + 'px', height: d + 'px' }"></span>
      </div>

      <div class="muzik-sag">
        <span>artists</span>
        <span>events</span>
        <span>playlists</span>
      </div>
    </BaseLink>

    <!-- Bülten -->
    <section class="bulten">
      <h2>BÜLTENİMİZE ABONE OL</h2>
      <p class="alt">TRENDLER, KAMPANYALAR VE DİĞER FIRSATLAR HAKKINDA İLK HABERLERİ SEN AL!</p>

      <p v-if="aboneDurum === 'tamam'" class="tesekkur">Teşekkürler, abone oldun ✓</p>

      <button v-else-if="!aboneAcik" type="button" class="abone" @click="aboneAcik = true">ABONE OL</button>

      <form v-else novalidate @submit.prevent="aboneOl">
        <BaseInput v-model="email" variant="bulten-kutu" type="email" placeholder="E-POSTA" />
        <button type="submit" class="abone">GÖNDER</button>
      </form>

      <BaseError v-if="aboneDurum === 'hata'" boyut="13" class="hata">Geçerli bir e-posta adresi gir.</BaseError>
    </section>
  </div>
</template>

<style scoped>
/* Kategori görselleri */
.vitrin {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}

/* Özel fiyatlar */
.ozel {
  position: relative;
  display: block;
}

.ozel img {
  width: 100%;
  aspect-ratio: 1896 / 842;
}

.ozel .kutu {
  position: absolute;
  bottom: 40px;
  left: 50%;
  padding: 0 8px;
  background: rgba(230, 230, 230, 0.88);
  font-size: 40px;
  font-weight: 700;
  line-height: 1.2;
  color: #000;
  transform: translateX(-50%);
  white-space: nowrap;
}

/* Get the look */
.stil {
  background: #000;
  color: #fff;
}

.stil h2 {
  margin: 0;
  padding: 18px 40px 16px;
  font-size: 40px;
  font-weight: 700;
  line-height: 1.1;
}

.stil-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}

.stil-kart {
  position: relative;
  display: block;
  color: #fff;
  text-decoration: none;
}

.stil-kart img {
  width: 100%;
  aspect-ratio: 4 / 5;
}

.stil-kart span {
  position: absolute;
  bottom: 20px;
  left: 20px;
  font-size: 22px;
  font-weight: 700;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.5);
}

.stil-alt {
  display: flex;
  justify-content: center;
  padding: 30px 0 52px;
}

.stil-alt button {
  height: 50px;
  padding: 0 14px;
  border: 1px solid #fff;
  background: transparent;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.3px;
  color: #fff;
  cursor: pointer;
}

.stil-alt button:hover {
  background: #fff;
  color: #000;
}

/* Üyelik programı */
.uyelik {
  position: relative;
}

.uyelik img {
  width: 100%;
  aspect-ratio: 1895 / 713;
}

.uyelik-icerik {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #fff;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 80px;
  font-weight: 800;
  letter-spacing: -4px;
  line-height: 1;
  text-align: center;
}

.uyelik-icerik p {
  margin: 12px 0 28px;
  font-size: 36px;
  font-weight: 700;
}

.uyelik-icerik button {
  height: 60px;
  padding: 0 20px;
  border: none;
  background: var(--renk-mavi);
  font-size: 16px;
  font-weight: 700;
  color: #fff;
  cursor: pointer;
}

/* Müzik köşesi */
.muzik {
  display: flex;
  align-items: center;
  height: 330px;
  padding: 0 20px;
  overflow: hidden;
  background: #000;
  color: #fff;
  text-decoration: none;
}

.muzik-yazi {
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  font-size: 150px;
  font-weight: 800;
  letter-spacing: -6px;
  line-height: 0.85;
}

.daireler {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 30px;
}

.daireler span {
  flex: 0 0 auto;
  border-radius: 50%;
  background: #4a4a4e;
}

.daireler span:nth-child(odd) {
  background: #6b6b70;
}

.muzik-sag {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  margin-left: auto;
  font-size: 64px;
  font-weight: 700;
  letter-spacing: -2px;
  line-height: 0.95;
}

/* Bülten */
.bulten {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 64px 24px 112px;
  text-align: center;
}

.bulten h2 {
  margin: 0 0 14px;
  font-size: 48px;
  font-weight: 700;
}

.bulten .alt {
  margin: 0 0 40px;
  font-size: 18px;
}

.abone {
  height: 50px;
  padding: 0 14px;
  border: 1px solid #000;
  background: #fff;
  font-size: 16px;
  font-weight: 700;
  color: #000;
  cursor: pointer;
}

.abone:hover {
  background: #000;
  color: #fff;
}

.bulten form {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.tesekkur {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
}

.hata {
  margin: 14px 0 0;
}

/* ---- Masaüstü: stil bölümü ölçüleri ---- */
@media (min-width: 1024px) {
  .stil h2 {
    padding: 28px;
    font-size: var(--yazi-baslik);
  }

  .stil-kart span {
    bottom: var(--bosluk-14);
    left: var(--bosluk-s);
    font-size: 20px;
  }

  .stil-alt {
    padding: 30px 0 26px;
  }

  .stil-alt button {
    width: 276px;
    font-size: 15px;
  }
}

/* ---- Mobil + tablet (tablette ızgaralar 4 sütun kalır) ---- */
@media (max-width: 1023px) {
  .ozel .kutu {
    bottom: var(--bosluk-12);
    font-size: 24px;
  }

  .stil h2 {
    padding: var(--bosluk-m);
    font-size: 24px;
  }

  .stil-kart span {
    bottom: var(--bosluk-10);
    left: var(--bosluk-10);
    font-size: var(--yazi-16);
  }

  .stil-alt {
    padding: var(--bosluk-l) var(--bosluk-m) var(--bosluk-xl);
  }

  .logo {
    font-size: 48px;
    letter-spacing: -2px;
  }

  .logo svg {
    width: 34px;
    height: 34px;
  }

  .uyelik-icerik {
    padding: 0 var(--bosluk-m);
    text-align: center;
  }

  .uyelik-icerik p {
    margin: var(--bosluk-s) 0 var(--bosluk-m);
    font-size: 20px;
  }

  .uyelik-icerik button {
    height: 48px;
  }

  .muzik {
    height: auto;
    gap: var(--bosluk-m);
    padding: var(--bosluk-xl) var(--bosluk-m);
  }

  .muzik-yazi {
    font-size: 96px;
    letter-spacing: -4px;
  }

  /* Süs daireleri dar ekranda yer kaplamasın */
  .daireler {
    display: none;
  }

  .muzik-sag {
    font-size: 40px;
  }

  .bulten {
    padding: var(--bosluk-xl) var(--bosluk-m) 56px;
  }

  .bulten h2 {
    font-size: 32px;
  }

  .bulten .alt {
    margin-bottom: var(--bosluk-l);
    font-size: var(--yazi-normal);
  }

  .bulten form {
    width: 100%;
  }

  .bulten form input {
    width: 100%;
    max-width: 300px;
  }
}

@media (max-width: 767px) {
  .vitrin,
  .stil-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  /* Geniş görsel mobilde çok alçalıyor; yazılar sığsın diye kare yapılır */
  .uyelik img {
    aspect-ratio: 1;
  }

  .muzik {
    flex-direction: column;
    align-items: flex-start;
  }

  .muzik-yazi {
    font-size: 56px;
    letter-spacing: -2px;
  }

  .muzik-sag {
    align-items: flex-start;
    margin-left: 0;
    font-size: 24px;
    letter-spacing: -1px;
  }

  .bulten h2 {
    font-size: 24px;
  }
}
</style>