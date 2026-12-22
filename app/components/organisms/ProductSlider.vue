<script setup lang="ts">
import type { Urun } from '~/types/urun'

defineProps<{ baslik: string; urunler: Urun[] }>()

const arayuz = useArayuzStore()

const serit = ref<HTMLElement | null>(null)

function kaydir(yon: number) {
  if (!serit.value) return
  serit.value.scrollBy({
    left: yon * serit.value.clientWidth * 0.8,
    behavior: 'smooth'
  })
}
</script>

<template>
  <section class="slider">
    <div class="ust">
      <h2>{{ baslik }}</h2>
      <div class="oklar">
        <button type="button" aria-label="Geri" @click="kaydir(-1)">‹</button>
        <button type="button" aria-label="İleri" @click="kaydir(1)">›</button>
      </div>
    </div>

    <div ref="serit" class="serit odak-grubu">
      <div v-for="urun in urunler" :key="urun.id" class="slide">
        <ProductCard :urun="urun" @onizle="arayuz.onizlemeAc" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.slider {
  margin: 0;
}

.ust {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

h2 {
  font-size: 18px;
  margin: 0;
}

.oklar {
  display: flex;
  gap: 8px;
}

.oklar button {
  width: 36px;
  height: 36px;
  border: 1px solid #000;
  background: #fff;
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
}

.oklar button:hover {
  background: #000;
  color: #fff;
}

.serit {
  display: flex;
  gap: 16px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}

.serit::-webkit-scrollbar {
  display: none;
}

.slide {
  flex: 0 0 calc((100% - 48px) / 4);
  scroll-snap-align: start;
}

@media (max-width: 1023px) {
  .ust {
    gap: var(--bosluk-m);
  }

  .oklar button {
    width: 44px;
    height: 44px;
  }

  .serit {
    gap: var(--bosluk-s);
    overscroll-behavior-x: contain;
  }

  .slide {
    flex-basis: 30%;
    min-width: 0;
  }
}

@media (max-width: 767px) {
  .slide {
    flex-basis: 44%;
  }
}
</style>