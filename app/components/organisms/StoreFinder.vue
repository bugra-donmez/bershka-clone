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

useEscKapat(() => emit('kapat'), () => props.acik)
</script>

<template>
  <Transition name="modal">
    <BaseOverlay v-if="acik" konum="orta" koyuluk="10" @click.self="emit('kapat')">
      <div class="kutu" role="dialog" :aria-label="baslik">
        <BaseButton variant="ikon" class="kapat" aria-label="Kapat" @click="emit('kapat')">
          <BaseIcon ad="kapat" :boyut="18" :kalinlik="2.2" />
        </BaseButton>

        <h2>{{ baslik }}</h2>

        <form class="arama" @submit.prevent="ara">
          <BaseInput v-model="sorgu" variant="magaza" placeholder="ADRES, ŞEHİR VEYA PK BELİRT" />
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
    </BaseOverlay>
  </Transition>
</template>

<style scoped>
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

@media (max-width: 1023px) {
  .kutu {
    max-height: calc(100% - 32px);
    padding: 56px var(--bosluk-l) var(--bosluk-l);
    overflow-y: auto;
  }

  .kapat {
    top: var(--bosluk-s);
    right: var(--bosluk-s);
    width: 44px;
    height: 44px;
  }

  .arama input {
    min-width: 0;
    height: 44px;
  }

  .arama button {
    flex: 0 0 auto;
    width: auto;
    min-width: 72px;
    min-height: 44px;
  }

  li button {
    min-height: 44px;
  }
}

/* Mobil: tam ekran, harita üstte, sonuçlar altta */
@media (max-width: 767px) {
  .kutu {
    width: 100%;
    height: 100%;
    max-height: none;
    padding: 56px var(--bosluk-m) var(--bosluk-l);
  }

  .govde {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: 160px auto;
    gap: var(--bosluk-l);
    min-height: 0;
  }
}
</style>