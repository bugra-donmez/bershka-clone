<script setup lang="ts">
const props = defineProps<{ acik: boolean; bedenler: string[] }>()
const emit = defineEmits<{ kapat: [] }>()

const beden = ref('')
const konum = ref('')
const hazir = computed(() => !!beden.value && konum.value.trim().length > 1)

// Her açılışta formu temizle
watch(
  () => props.acik,
  (a) => {
    if (!a) return
    beden.value = ''
    konum.value = ''
  }
)

useEscKapat(() => emit('kapat'), () => props.acik)
</script>

<template>
  <Transition name="modal">
    <BaseOverlay v-if="acik" konum="orta" koyuluk="15" @click.self="emit('kapat')">
      <div class="kutu" role="dialog" aria-label="Mağazada mevcudiyet">
        <BaseButton variant="ikon" class="kapat" aria-label="Kapat" @click="emit('kapat')">
          <BaseIcon ad="kapat" :boyut="18" :kalinlik="2.2" />
        </BaseButton>

        <h2>Mağazada mevcudiyet</h2>

        <h3>Hangi bedeni arıyorsun?</h3>
        <div class="bedenler">
          <button
            v-for="b in bedenler"
            :key="b"
            type="button"
            class="yuvarlak"
            :class="{ secili: beden === b }"
            @click="beden = b"
          >
            {{ b }}
          </button>
        </div>

        <h3 class="konum-baslik">Konumunu belirt</h3>
        <p class="aciklama">Sana en yakın mağazalardaki stok durumunu göstereceğiz.</p>

        <div class="alan">
          <input v-model="konum" type="text" aria-label="Konum" />
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="M21 3L3 10.5l7.5 3L13.5 21 21 3z" />
          </svg>
        </div>

        <button type="button" class="stok" :disabled="!hazir" @click="emit('kapat')">
          STOK DURUMUNU GÖRÜNTÜLE
        </button>
      </div>
    </BaseOverlay>
  </Transition>
</template>

<style scoped>
.kutu {
  position: relative;
  width: min(544px, calc(100% - 32px));
  padding: 64px 72px 72px;
  background: #fff;
}

.kapat {
  position: absolute;
  top: 18px;
  right: 22px;
}

h2 {
  margin: 0 0 38px;
  font-size: 22px;
  font-weight: 700;
}

h3 {
  margin: 0 0 16px;
  font-size: 14px;
  font-weight: 700;
}

.konum-baslik {
  margin: 42px 0 6px;
}

.aciklama {
  margin: 0 0 16px;
  font-size: 11px;
}

.bedenler {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.yuvarlak {
  width: 40px;
  height: 40px;
  padding: 0;
  border: 1px solid #ccc;
  border-radius: 50%;
  background: #fff;
  font-size: 13px;
  color: #000;
  cursor: pointer;
}

.yuvarlak:hover,
.yuvarlak.secili {
  border-color: #000;
}

.alan {
  position: relative;
}

.alan input {
  width: 100%;
  height: 40px;
  padding: 0 44px 0 14px;
  border: 1px solid #aaa;
  font-size: 13px;
}

.alan input:focus {
  outline: none;
  border-color: #000;
}

.alan svg {
  position: absolute;
  top: 11px;
  right: 14px;
}

.stok {
  width: 100%;
  height: 48px;
  margin-top: 46px;
  border: none;
  background: #000;
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.3px;
  cursor: pointer;
}

.stok:disabled {
  background: #bdbdbd;
  cursor: default;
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

  .yuvarlak {
    width: 44px;
    height: 44px;
  }

  .alan input {
    height: 44px;
  }

  .alan svg {
    top: 13px;
  }
}

/* Mobil: tam ekran, kendi içinde kaydırılır */
@media (max-width: 767px) {
  .kutu {
    width: 100%;
    height: 100%;
    max-height: none;
    padding: 56px var(--bosluk-m) var(--bosluk-l);
  }

  .alan input {
    font-size: var(--yazi-16);
  }

  .konum-baslik {
    margin-top: var(--bosluk-xl);
  }

  .stok {
    margin-top: var(--bosluk-l);
  }
}
</style>