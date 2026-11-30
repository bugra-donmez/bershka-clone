<script setup lang="ts">
const arayuz = useArayuzStore()
const kullanici = useKullaniciStore()

const email = ref('')
const sifre = ref('')
const sifreGoster = ref(false)
const surdur = ref(false)
const telKod = ref('+90')
const telefon = ref('')
const bulten = ref(false)
const gizlilik = ref(false)

const hata = ref('')
const bilgi = ref('')
const yukleniyor = ref(false)

const telKodlari = ['+90', '+49', '+44', '+33', '+1']

function formuTemizle() {
  email.value = ''
  sifre.value = ''
  sifreGoster.value = false
  surdur.value = false
  telKod.value = '+90'
  telefon.value = ''
  bulten.value = false
  gizlilik.value = false
  hata.value = ''
  bilgi.value = ''
}

// Panel açılınca ve ekran değişince formu temizle
watch([() => arayuz.hesapPaneli, () => arayuz.gorunum], formuTemizle)

// Telefon alanına sadece rakam
watch(telefon, (v) => {
  const duzgun = v.replace(/\D/g, '').slice(0, 11)
  if (duzgun !== v) telefon.value = duzgun
})

function emailGecerli(e: string) {
  return /^\S+@\S+\.\S+$/.test(e)
}

async function girisYap() {
  hata.value = ''

  if (!email.value.trim() || !sifre.value) {
    hata.value = 'E-posta ve şifreni gir.'
    return
  }

  yukleniyor.value = true
  try {
    await kullanici.girisYap(email.value.trim(), sifre.value, surdur.value)
    arayuz.hesapKapat()
  } catch (e: any) {
    hata.value = e.message
  } finally {
    yukleniyor.value = false
  }
}

async function hesapOlustur() {
  hata.value = ''

  if (!emailGecerli(email.value.trim())) {
    hata.value = 'Geçerli bir e-posta adresi gir.'
    return
  }
  if (sifre.value.length < 6) {
    hata.value = 'Şifre en az 6 karakter olmalı.'
    return
  }
  if (telefon.value.length < 10) {
    hata.value = 'Geçerli bir telefon numarası gir.'
    return
  }
  if (!gizlilik.value) {
    hata.value = 'Devam etmek için Gizlilik Politikasını kabul etmelisin.'
    return
  }

  yukleniyor.value = true
  try {
    await kullanici.hesapOlustur(email.value.trim(), sifre.value, surdur.value)
    arayuz.hesapKapat()
  } catch (e: any) {
    hata.value = e.message
  } finally {
    yukleniyor.value = false
  }
}

async function sifirla() {
  hata.value = ''
  bilgi.value = ''

  if (!emailGecerli(email.value.trim())) {
    hata.value = 'Geçerli bir e-posta adresi gir.'
    return
  }

  yukleniyor.value = true
  try {
    await kullanici.sifreSifirla(email.value.trim())
    bilgi.value = 'Parola sıfırlama talimatlarını e-posta adresine gönderdik.'
  } catch (e: any) {
    hata.value = e.message
  } finally {
    yukleniyor.value = false
  }
}

function facebook() {
  hata.value = 'Facebook ile giriş bu projede etkin değil.'
}

function escKapat(e: KeyboardEvent) {
  if (e.key === 'Escape') arayuz.hesapKapat()
}

onMounted(() => window.addEventListener('keydown', escKapat))
onUnmounted(() => window.removeEventListener('keydown', escKapat))
</script>

<template>
  <Transition name="panel">
    <div v-if="arayuz.hesapPaneli" class="kaplama" @click.self="arayuz.hesapKapat()">
      <aside class="panel" role="dialog" aria-label="Hesap">
        <!-- Üst çubuk: geri oku, başlık ve kapat -->
        <div class="ust" :class="{ cizgili: arayuz.gorunum === 'kayit' }">
          <button
            v-if="arayuz.gorunum !== 'giris'"
            type="button"
            class="ikon-buton"
            aria-label="Geri"
            @click="arayuz.gorunum = 'giris'"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20 12H4M10 6l-6 6 6 6" />
            </svg>
          </button>

          <span v-if="arayuz.gorunum === 'kayit'" class="ust-baslik">HESAP OLUŞTUR</span>

          <button
            v-if="arayuz.gorunum === 'giris'"
            type="button"
            class="ikon-buton sag"
            aria-label="Kapat"
            @click="arayuz.hesapKapat()"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <path d="M4 4l16 16M20 4L4 20" />
            </svg>
          </button>
        </div>

        <!-- 1) OTURUM AÇ -->
        <div v-if="arayuz.gorunum === 'giris'" class="icerik">
          <h2>OTURUM AÇ VEYA BERSHKA MMBRS HESABI OLUŞTUR</h2>

          <p class="aciklama">
            Online veya mağazadan yapacağın tüm alışverişlerde 2 para iadesi al, ödüller kazan ve özel avantajlardan yararlan.
          </p>
          <p class="aciklama">Hemen katıl ve <b>150,00 TL</b> tutarındaki ilk ödülünü kazan</p>

          <button type="button" class="facebook" @click="facebook">
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="12" fill="#1877f2" />
              <path d="M13.5 19v-6h2l.4-2.5h-2.4V9.2c0-.8.3-1.3 1.4-1.3H16V5.7c-.2 0-1-.1-1.9-.1-2 0-3.3 1.2-3.3 3.4v1.5H9v2.5h1.8v6h2.7z" fill="#fff" />
            </svg>
            <span>FACEBOOK İLE DEVAM ET</span>
          </button>

          <p class="gizlilik">
            Sosyal medya hesabımla giriş yaparak hesaplarımın
            <a href="#" @click.prevent>Gizlilik Politikasına</a>
            uygun şekilde bağlanmasını kabul ediyorum
          </p>

          <form novalidate @submit.prevent="girisYap">
            <input v-model="email" type="email" placeholder="E-POSTA" autocomplete="email" />

            <div class="sifre">
              <input
                v-model="sifre"
                :type="sifreGoster ? 'text' : 'password'"
                placeholder="ŞİFRE"
                autocomplete="current-password"
              />
              <button type="button" class="goz" aria-label="Şifreyi göster" @click="sifreGoster = !sifreGoster">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
                  <circle cx="12" cy="12" r="3" fill="currentColor" />
                </svg>
              </button>
            </div>

            <button type="button" class="unuttum" @click="arayuz.gorunum = 'unuttum'">PAROLANI MI UNUTTUN?</button>

            <label class="onay">
              <input v-model="surdur" type="checkbox" />
              <span>Oturumu sürdür</span>
            </label>

            <p v-if="hata" class="hata">{{ hata }}</p>

            <button type="submit" class="mavi" :disabled="yukleniyor">
              <IkonNokta renk="#fff" :boyut="18" />
              {{ yukleniyor ? 'GİRİŞ YAPILIYOR...' : 'OTURUM AÇ' }}
            </button>
          </form>

          <p class="kayit">
            HESABIN YOK MU?
            <button type="button" @click="arayuz.gorunum = 'kayit'">KAYIT OL</button>
          </p>
        </div>

        <!-- 2) HESAP OLUŞTUR -->
        <div v-else-if="arayuz.gorunum === 'kayit'" class="icerik">
          <div class="kutu">
            <IkonNokta :boyut="22" />
            <span>BERSHKA MMBRS hesabını oluştur ve 150,00 TL ödül kazan</span>
          </div>

          <form novalidate @submit.prevent="hesapOlustur">
            <input v-model="email" type="email" placeholder="E-POSTA" autocomplete="email" />

            <div class="sifre bosluk">
              <input
                v-model="sifre"
                :type="sifreGoster ? 'text' : 'password'"
                placeholder="ŞİFRE"
                autocomplete="new-password"
              />
              <button type="button" class="goz" aria-label="Şifreyi göster" @click="sifreGoster = !sifreGoster">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
                  <circle cx="12" cy="12" r="3" fill="currentColor" />
                </svg>
              </button>
            </div>

            <div class="telefon bosluk">
              <div class="kod">
                <select v-model="telKod" aria-label="Ülke kodu">
                  <option v-for="k in telKodlari" :key="k" :value="k">{{ k }}</option>
                </select>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
                  <path d="M5 9l7 7 7-7" />
                </svg>
              </div>
              <input v-model="telefon" type="tel" inputmode="numeric" placeholder="TELEFON" autocomplete="tel-national" />
            </div>

            <p class="not">Numaranı doğrulamak ve hesabınla ilişkilendirmek için sana bir SMS göndereceğiz</p>

            <label class="onay">
              <input v-model="surdur" type="checkbox" />
              <span>Oturumu sürdür</span>
            </label>

            <div class="kutu">
              <IkonNokta :boyut="22" />
              <span>Ayrıca, bültene abone olduğun için 50,00 TL kazan</span>
            </div>

            <label class="onay ust-bosluk">
              <input v-model="bulten" type="checkbox" />
              <span>BERSHKA'daki yenilikler, haberler ve kampanyalar hakkında iletiler almayı kabul ediyorum</span>
            </label>

            <label class="onay">
              <input v-model="gizlilik" type="checkbox" />
              <span><a href="#" @click.prevent>Gizlilik Politikasını</a> okudum ve kabul ediyorum</span>
            </label>

            <p v-if="hata" class="hata">{{ hata }}</p>

            <button type="submit" class="mavi" :disabled="yukleniyor">
              <IkonNokta renk="#fff" :boyut="18" />
              {{ yukleniyor ? 'OLUŞTURULUYOR...' : 'HESAP OLUŞTUR' }}
            </button>
          </form>
        </div>

        <!-- 3) PAROLANI MI UNUTTUN? -->
        <div v-else class="icerik">
          <h2 class="sol">PAROLANI MI UNUTTUN?</h2>
          <p class="aciklama sol">Parolanı sıfırlaman için e-posta adresine talimatlar göndereceğiz</p>

          <form novalidate @submit.prevent="sifirla">
            <input v-model="email" type="email" placeholder="E-POSTA" autocomplete="email" />

            <p v-if="hata" class="hata ust-bosluk">{{ hata }}</p>
            <p v-if="bilgi" class="basari ust-bosluk">{{ bilgi }}</p>

            <button type="submit" class="mavi ust-bosluk-l" :disabled="yukleniyor">
              <IkonNokta renk="#fff" :boyut="18" />
              {{ yukleniyor ? 'GÖNDERİLİYOR...' : 'SIFIRLA' }}
            </button>
          </form>
        </div>
      </aside>
    </div>
  </Transition>
</template>

<style scoped>
.kaplama {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  justify-content: flex-end;
  background: rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(20px);
}

.panel {
  width: min(100%, 390px);
  height: 100%;
  overflow-y: auto;
  background: #fff;
}

.ust {
  position: relative;
  display: flex;
  align-items: center;
  height: 56px;
  padding: 0 20px;
}

.ust.cizgili {
  border-bottom: 1px solid var(--renk-kenar);
}

.ust-baslik {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.3px;
}

.ikon-buton {
  padding: 0;
  border: none;
  background: none;
  color: var(--renk-ana);
  cursor: pointer;
}

.ikon-buton.sag {
  margin-left: auto;
}

.icerik {
  padding: 16px 24px 32px;
}

h2 {
  margin: 0 0 20px;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.25;
  text-align: center;
}

h2.sol {
  margin-top: 24px;
  font-size: 16px;
  text-align: left;
}

.aciklama {
  margin: 0 0 24px;
  font-size: 12px;
  line-height: 1.6;
  text-align: center;
}

.aciklama.sol {
  margin-bottom: 20px;
  text-align: left;
}

.facebook {
  display: flex;
  align-items: center;
  width: 100%;
  height: 48px;
  padding: 0 16px;
  border: 1px solid var(--renk-ana);
  background: #fff;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.facebook span {
  flex: 1;
  padding-right: 22px;
  text-align: center;
}

.gizlilik {
  margin: 12px 0 32px;
  font-size: 11px;
  line-height: 1.6;
  text-align: center;
  color: var(--renk-yazi-soluk);
}

.gizlilik a {
  color: var(--renk-ana);
}

form input[type='email'],
form input[type='text'],
form input[type='password'],
form input[type='tel'] {
  width: 100%;
  height: 48px;
  padding: 0 16px;
  border: 1px solid var(--renk-kenar-koyu);
  font-size: 13px;
  letter-spacing: 0.3px;
}

form input:focus,
form select:focus {
  outline: none;
  border-color: var(--renk-ana);
}

form input::placeholder {
  color: var(--renk-yazi-soluk);
}

.sifre {
  position: relative;
  margin-top: 28px;
}

.sifre.bosluk {
  margin-top: 28px;
}

.sifre input {
  padding-right: 48px;
}

.goz {
  position: absolute;
  top: 0;
  right: 0;
  height: 100%;
  padding: 0 14px;
  border: none;
  background: none;
  cursor: pointer;
}

.telefon {
  display: flex;
  gap: 8px;
  margin-top: 20px;
}

.kod {
  position: relative;
  flex: 0 0 110px;
}

.kod select {
  width: 100%;
  height: 48px;
  padding: 0 32px 0 16px;
  border: 1px solid var(--renk-kenar-koyu);
  background: #fff;
  font-size: 13px;
  appearance: none;
  cursor: pointer;
}

.kod svg {
  position: absolute;
  top: 16px;
  right: 12px;
  pointer-events: none;
}

.telefon input {
  flex: 1;
  min-width: 0;
}

.not {
  margin: 14px 0 20px;
  font-size: 11px;
  line-height: 1.5;
}

.kutu {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
  padding: 20px 18px;
  background: #ebebff;
  font-size: 12px;
  line-height: 1.5;
}

.kutu :deep(svg) {
  flex: 0 0 auto;
}

.unuttum {
  display: block;
  margin: 28px 0 24px;
  padding: 0;
  border: none;
  background: none;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.onay {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 20px;
  font-size: 13px;
  line-height: 1.5;
  cursor: pointer;
}

.onay input {
  flex: 0 0 auto;
  width: 18px;
  height: 18px;
  margin: 1px 0 0;
  accent-color: #000;
}

.onay a {
  color: var(--renk-ana);
}

.ust-bosluk {
  margin-top: 24px;
}

.ust-bosluk-l {
  margin-top: 40px;
}

.hata {
  margin: 0 0 12px;
  font-size: 12px;
  color: var(--renk-hata);
}

.basari {
  margin: 0 0 12px;
  font-size: 12px;
  font-weight: 700;
}

.mavi {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  height: 48px;
  border: none;
  background: var(--renk-mavi);
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.3px;
  cursor: pointer;
}

.mavi:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.kayit {
  margin: 28px 0 0;
  font-size: 12px;
  text-align: center;
}

.kayit button {
  padding: 0;
  border: none;
  background: none;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.panel-enter-active,
.panel-leave-active {
  transition: opacity 0.25s;
}

.panel-enter-active .panel,
.panel-leave-active .panel {
  transition: transform 0.25s;
}

.panel-enter-from,
.panel-leave-to {
  opacity: 0;
}

.panel-enter-from .panel,
.panel-leave-to .panel {
  transform: translateX(40px);
}
</style>