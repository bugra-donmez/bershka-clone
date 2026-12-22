<script setup lang="ts">
import type { BilgiBaglanti, BilgiSayfaVerisi } from '~/types/bilgi'

// Veri prop ile gelir; SSS maddelerinin açık/kapalı durumu yalnızca burada tutulur
defineProps<{
  sayfa: BilgiSayfaVerisi
  baglantilar: BilgiBaglanti[]
}>()

const acikMadde = ref<number | null>(null)

function degistir(i: number) {
  acikMadde.value = acikMadde.value === i ? null : i
}
</script>

<template>
  <div class="bilgi">
    <aside class="yan">
      <BilgiGezinti :baglantilar="baglantilar" />
    </aside>

    <article class="icerik">
      <h1>{{ sayfa.baslik.toLocaleUpperCase('tr') }}</h1>
      <p class="not">Örnek metin, ders projesi</p>

      <section v-for="b in sayfa.bolumler" :key="b.baslik">
        <h2>{{ b.baslik }}</h2>
        <p v-for="p in b.paragraflar" :key="p">{{ p }}</p>
      </section>

      <div v-if="sayfa.sorular" class="sorular">
        <AkordeonMaddesi
          v-for="(s, i) in sayfa.sorular"
          :key="s.soru"
          :baslik="s.soru"
          :acik="acikMadde === i"
          @degistir="degistir(i)"
        >
          {{ s.cevap }}
        </AkordeonMaddesi>
      </div>

      <slot />
    </article>
  </div>
</template>

<style scoped>
.bilgi {
  display: grid;
  grid-template-columns: var(--bilgi-yan-genislik) minmax(0, var(--bilgi-icerik-genislik));
  gap: var(--bosluk-xl);
  padding: var(--bosluk-xl) var(--bosluk-xl) 64px;
}

.not {
  margin: 0 0 var(--bosluk-l);
  font-size: var(--yazi-kucuk);
  color: var(--renk-soluk);
}

h1 {
  margin: 0 0 var(--bosluk-s);
  font-size: var(--yazi-buyuk);
  font-weight: 700;
}

h2 {
  margin: var(--bosluk-l) 0 var(--bosluk-s);
  font-size: var(--yazi-16);
}

p {
  font-size: var(--yazi-normal);
  line-height: 1.6;
}

.sorular {
  border-top: 1px solid var(--renk-kenar);
}

/* Küçük ekran: gezinti üstte, metin altında tek sütun (yan boşluğu AppMain verir) */
@media (max-width: 1023px) {
  .bilgi {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--bosluk-l);
    max-width: var(--bilgi-icerik-genislik);
    margin: 0 auto;
    padding: 0 0 var(--bosluk-xl);
  }

  .icerik {
    min-width: 0;
    overflow-wrap: anywhere;
  }
}
</style>
