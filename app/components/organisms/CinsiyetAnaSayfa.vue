<script setup lang="ts">
import { ERKEK_VITRIN, KADIN_VITRIN } from '~/utils/menu'

const props = defineProps<{ cinsiyet: 'kadin' | 'erkek' }>()

const arayuz = useArayuzStore()
const kullanici = useKullaniciStore()

// Gerçek görseller gelince bu adresleri değiştirmen yeter (örn. '/gorseller/ozel-fiyatlar.jpg')
const OZEL_GORSEL = 'https://placehold.co/1896x842/555555/dddddd?text=OZEL+FIYATLAR'
const MMBRS_GORSEL = 'https://placehold.co/1895x713/2a4aa8/ffffff?text=MMBRS'

const vitrin = computed(() => (props.cinsiyet === 'kadin' ? KADIN_VITRIN : ERKEK_VITRIN))
const vitrinRenkleri = ['f4f4f6/222222', '111111/ffffff', 'f4f4f6/222222', '111111/ffffff']
const vitrinGorsel = (slug: string, i: number) =>
  `https://placehold.co/600x750/${vitrinRenkleri[i % 4]}?text=${slug}`

const stiller = computed(() =>
  props.cinsiyet === 'kadin'
    ? ['PARTY', 'COZY', 'TRENDY', 'CASUAL']
    : ['STREETWEAR', 'DENİM', 'CASUAL', 'TRACKSUİT']
)
const stilRenkleri = ['8a7a68', '5a5f66', '7d8a99', '9a9a9a']
const stilGorsel = (i: number) => `https://placehold.co/600x750/${stilRenkleri[i % 4]}/ffffff?text=look`

const daireler = [140, 140, 280, 280]

async function mmbrs() {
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
    <HeroBanner :cinsiyet="cinsiyet" />

    <!-- Kategori görselleri -->
    <section class="vitrin">
      <NuxtLink v-for="(k, i) in vitrin" :key="k.slug" :to="`/${cinsiyet}/${k.slug}`" class="kart">
        <BaseImage :src="vitrinGorsel(k.slug, i)" :alt="k.ad" blok />
        <span>{{ k.ad }}</span>
      </NuxtLink>
    </section>

    <!-- Özel fiyatlar -->
    <NuxtLink :to="`/${cinsiyet}/ozel-fiyatlar`" class="ozel">
      <BaseImage :src="OZEL_GORSEL" alt="Özel fiyatlar" blok />
      <span class="kutu">ÖZEL FİYATLAR</span>
    </NuxtLink>

    <!-- Get the look -->
    <section class="stil">
      <h2>GET THE LOOK</h2>

      <div class="stil-grid">
        <BaseLink v-for="(s, i) in stiller" :key="s" class="stil-kart">
          <BaseImage :src="stilGorsel(i)" :alt="s" blok />
          <span>{{ s }}</span>
        </BaseLink>
      </div>

      <div class="stil-alt">
        <button type="button">TÜM STİLLERİ GÖRÜNTÜLE</button>
      </div>
    </section>

    <!-- MMBRS -->
    <section class="mmbrs">
      <BaseImage :src="MMBRS_GORSEL" alt="MMBRS" blok />

      <div class="mmbrs-icerik">
        <div class="logo">
          MMBRS
          <BaseDot renk="#fff" :boyut="56" />
        </div>
        <p>BENZERSİZ DENEYİMLERE ÖZEL ERİŞİMİN.</p>
        <button type="button" @click="mmbrs">MMBRS'A KATILIN</button>
      </div>
    </section>

    <!-- Bershka Music -->
    <BaseLink class="muzik">
      <div class="muzik-yazi">
        <span>BERSHKA</span>
        <span>MUSIC</span>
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

.kart {
  display: block;
  color: #000;
  text-decoration: none;
}

.kart img {
  width: 100%;
  aspect-ratio: 4 / 5;
}

.kart span {
  display: block;
  padding: 0 10px;
  font-size: 22px;
  font-weight: 700;
  line-height: 27px;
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

/* MMBRS */
.mmbrs {
  position: relative;
}

.mmbrs img {
  width: 100%;
  aspect-ratio: 1895 / 713;
}

.mmbrs-icerik {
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
}

.mmbrs-icerik p {
  margin: 12px 0 28px;
  font-size: 36px;
  font-weight: 700;
}

.mmbrs-icerik button {
  height: 60px;
  padding: 0 20px;
  border: none;
  background: var(--renk-mavi);
  font-size: 16px;
  font-weight: 700;
  color: #fff;
  cursor: pointer;
}

/* Bershka Music */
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

/* ---- Mobil + tablet (tablette ızgaralar 4 sütun kalır) ---- */
@media (max-width: 1023px) {
  .kart span {
    padding: var(--bosluk-6) var(--bosluk-s) var(--bosluk-12);
    font-size: var(--yazi-16);
    line-height: 1.25;
    overflow-wrap: anywhere;
  }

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

  .mmbrs-icerik {
    padding: 0 var(--bosluk-m);
    text-align: center;
  }

  .mmbrs-icerik p {
    margin: var(--bosluk-s) 0 var(--bosluk-m);
    font-size: 20px;
  }

  .mmbrs-icerik button {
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
  .mmbrs img {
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