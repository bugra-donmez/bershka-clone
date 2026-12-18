<script setup lang="ts">
const props = defineProps<{ acik: boolean; baslik: string }>()
const emit = defineEmits<{ kapat: []; sec: [{ ad: string; adres: string }] }>()

const sorgu = ref('')
const sonuclar = ref<{ ad: string; adres: string }[]>([])

// Her açılışta temizle
watch(
  () => props.acik,
  (a) => {
    if (!a) return
    sorgu.value = ''
    sonuclar.value = []
  }
)

// Gerçek mağaza verisi yok, yazılan yere göre örnek mağazalar üretiyoruz
function ara() {
  const q = sorgu.value.trim()
  if (q.length < 2) return

  const b = q.toLocaleUpperCase('tr')
  sonuclar.value = [
    { ad: `BERSHKA ${b} FORUM`, adres: 'Örnek Cad. No: 12' },
    { ad: `BERSHKA ${b} ÇARŞI`, adres: 'Örnek Sok. No: 4' },
    { ad: `BERSHKA ${b} PLAZA`, adres: 'Örnek Bulv. No: 27' }
  ]
}

function escKapat(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.acik) emit('kapat')
}

onMounted(() => window.addEventListener('keydown', escKapat))
onUnmounted(() => window.removeEventListener('keydown', escKapat))
</script>

<template>
  <Transition name="modal">
    <div v-if="acik" class="kaplama" @click.self="emit('kapat')">
      <div class="kutu" role="dialog" :aria-label="baslik">
        <button type="button" class="kapat" aria-label="Kapat" @click="emit('kapat')">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <path d="M4 4l16 16M20 4L4 20" />
          </svg>
        </button>

        <h2>{{ baslik }}</h2>

        <form class="arama" @submit.prevent="ara">
          <input v-model="sorgu" type="text" placeholder="ADRES, ŞEHİR VEYA PK BELİRT" />
          <button type="submit">ARA</button>
        </form>

        <div class="govde">
          <div class="harita">HARİTA</div>

          <div class="sag">
            <template v-if="!sonuclar.length">
              <h3>HAYDİ!</h3>
              <p>En yakındaki mağazayı bulmak için bize adresini, şehrini veya posta kodunu belirt</p>
            </template>

            <ul v-else>
              <li v-for="m in sonuclar" :key="m.ad">
                <button type="button" @click="emit('sec', m)">
                  <b>{{ m.ad }}</b>
                  <span>{{ m.adres }}</span>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.kaplama {
  position: fixed;
  inset: 0;
  z-index: 250;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(20px);
}

.kutu {
  position: relative;
  width: min(710px, calc(100% - 32px));
  padding: 56px 58px 58px;
  background: #fff;
}

.kapat {
  position: absolute;
  top: 18px;
  right: 22px;
  padding: 0;
  border: none;
  background: none;
  color: #000;
  cursor: pointer;
}

h2 {
  margin: 0 0 28px;
  font-size: 16px;
  font-weight: 700;
}

.arama {
  display: flex;
  gap: 14px;
  margin-bottom: 20px;
}

.arama input {
  flex: 1;
  height: 40px;
  padding: 0 12px;
  border: 1px solid #999;
  font-size: 11px;
  letter-spacing: 0.3px;
}

.arama input:focus {
  outline: none;
  border-color: #000;
}

.arama button {
  width: 113px;
  border: none;
  background: #000;
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}

.govde {
  display: grid;
  grid-template-columns: 314px 1fr;
  gap: 40px;
  min-height: 288px;
}

.harita {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #cfe8ef;
  font-size: 11px;
  letter-spacing: 1px;
  color: #6a8a94;
}

.sag {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

h3 {
  margin: 0 0 12px;
  font-size: 15px;
  font-weight: 700;
  text-align: center;
}

p {
  margin: 0;
  font-size: 11px;
  line-height: 1.5;
  text-align: center;
}

ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

li button {
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 100%;
  padding: 12px 0;
  border: none;
  border-bottom: 1px solid var(--renk-kenar);
  background: none;
  font-size: 11px;
  text-align: left;
  cursor: pointer;
}

li button:hover {
  background: #f4f4f4;
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>