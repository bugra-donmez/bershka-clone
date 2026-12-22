<script setup lang="ts">
const props = withDefaults(defineProps<{ cinsiyet?: 'kadin' | 'erkek' }>(), { cinsiyet: 'kadin' })

// Video yoksa sayfa çökmesin diye yol değişkenle veriliyor
const videoYolu = '/videolar/banner.mp4'

const video = ref<HTMLVideoElement | null>(null)
const oynuyor = ref(true)
const sessiz = ref(true)
const ilerleme = ref(0)

const etiket = computed(() => (props.cinsiyet === 'kadin' ? 'WOMENSWEAR' : 'MENSWEAR'))

function oynatDurdur() {
  const v = video.value
  if (!v) return

  if (v.paused) {
    v.play().catch(() => {})
    oynuyor.value = true
  } else {
    v.pause()
    oynuyor.value = false
  }
}

function sesDegistir() {
  const v = video.value
  if (!v) return
  v.muted = !v.muted
  sessiz.value = v.muted
}

function zaman() {
  const v = video.value
  if (v && v.duration) ilerleme.value = (v.currentTime / v.duration) * 100
}
</script>

<template>
  <section class="hero">
    <div class="kutu">
      <video
        ref="video"
        :src="videoYolu"
        poster="https://placehold.co/1233x750/222222/ffffff?text=BANNER"
        autoplay
        muted
        loop
        playsinline
        @timeupdate="zaman"
      ></video>

      <NuxtLink :to="`/${cinsiyet}/yeni`" class="baslik" aria-label="Yeni ürünler">
        <span class="etiket">{{ etiket }}</span>
        <span class="yeni">YENİ</span>
        <span class="cubuk"><i :style="{ width: ilerleme + '%' }"></i></span>
      </NuxtLink>
    </div>

    <div class="kontrol">
      <button type="button" :aria-label="oynuyor ? 'Durdur' : 'Oynat'" @click="oynatDurdur">
        <svg v-if="oynuyor" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <rect x="6" y="4" width="4" height="16" />
          <rect x="14" y="4" width="4" height="16" />
        </svg>
        <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M7 4l13 8-13 8z" />
        </svg>
      </button>

      <button type="button" :aria-label="sessiz ? 'Sesi aç' : 'Sesi kapat'" @click="sesDegistir">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" stroke="none" />
          <path v-if="sessiz" d="M17 9l5 6M22 9l-5 6" />
          <path v-else d="M16 8a5 5 0 010 8M18.5 5.5a9 9 0 010 13" />
        </svg>
      </button>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  display: flex;
  justify-content: center;
  background: #000;
}

.kutu {
  position: relative;
  width: 65%;
  aspect-ratio: 1233 / 750;
  overflow: hidden;
  background: #111;
}

video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.baslik {
  position: absolute;
  bottom: 40px;
  left: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #000;
  text-decoration: none;
  transform: translateX(-50%);
}

.etiket {
  padding: 2px 6px;
  background: rgba(200, 200, 200, 0.85);
  font-size: 14px;
  font-weight: 700;
}

.yeni {
  padding: 0 8px;
  background: rgba(230, 230, 230, 0.88);
  font-size: 40px;
  font-weight: 700;
  line-height: 1.15;
}

.cubuk {
  width: 75px;
  height: 3px;
  margin-top: 22px;
  background: rgba(255, 255, 255, 0.4);
}

.cubuk i {
  display: block;
  height: 100%;
  background: #fff;
}

.kontrol {
  position: absolute;
  bottom: 40px;
  left: 40px;
  display: flex;
  gap: 24px;
}

.kontrol button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: none;
  background: rgba(200, 200, 200, 0.85);
  color: #000;
  cursor: pointer;
}

@media (max-width: 1023px) {
  .kutu {
    width: 100%;
  }

  .baslik {
    bottom: var(--bosluk-12);
  }

  .yeni {
    font-size: 28px;
  }

  .cubuk {
    margin-top: var(--bosluk-10);
  }

  /* Ortadaki başlıkla çakışmasın diye düğmeler sağ üste alınır */
  .kontrol {
    top: var(--bosluk-s);
    right: var(--bosluk-s);
    bottom: auto;
    left: auto;
    gap: var(--bosluk-s);
  }

  .kontrol button {
    width: 44px;
    height: 44px;
  }
}
</style>