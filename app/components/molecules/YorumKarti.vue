<script setup lang="ts">
import type { YorumGorunumu } from '~/types/yorum'

// Tek yorum: puan, başlık, metin, yazar ve tarih. Üst başlık (ürün bağlantısı) ve işlemler (düzenle/sil) slot ile gelir.
defineProps<{ yorum: YorumGorunumu }>()

function tarihYaz(tarih: string) {
  const d = new Date(tarih)
  return Number.isNaN(d.getTime()) ? tarih : d.toLocaleDateString('tr-TR', { dateStyle: 'medium' })
}
</script>

<template>
  <article class="yorum-karti" :class="{ kendi: yorum.kendi }">
    <div v-if="$slots.ust || yorum.kendi" class="ust">
      <span v-if="yorum.kendi" class="rozet">SENİN YORUMUN</span>
      <slot name="ust" />
    </div>
    <div class="baslik-satir">
      <BaseRating :puan="yorum.puan" boyut="kucuk" />
      <h3>{{ yorum.baslik }}</h3>
    </div>
    <p class="metin">{{ yorum.metin }}</p>
    <p class="alt">{{ yorum.yazar }} · {{ tarihYaz(yorum.tarih) }}</p>
    <div v-if="$slots.islemler" class="islemler">
      <slot name="islemler" />
    </div>
  </article>
</template>

<style scoped>
.yorum-karti {
  padding: var(--bosluk-l) 0;
  border-bottom: 1px solid var(--renk-kenar);
}

.ust {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--bosluk-s) var(--bosluk-m);
  margin-bottom: var(--bosluk-s);
  font-size: var(--yazi-kucuk);
}

.rozet {
  font-size: var(--yazi-10);
  font-weight: 700;
  letter-spacing: var(--harf-araligi-ince);
  color: var(--renk-altin);
}

.baslik-satir {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--bosluk-s) var(--bosluk-12);
}

h3 {
  margin: 0;
  font-size: var(--yazi-normal);
  font-weight: 700;
}

.metin {
  margin: var(--bosluk-s) 0;
  font-size: var(--yazi-orta);
  line-height: 1.5;
  white-space: pre-line;
  overflow-wrap: anywhere;
}

.alt {
  margin: 0;
  font-size: var(--yazi-kucuk);
  color: var(--renk-yazi-soluk);
}

.islemler {
  display: flex;
  gap: var(--bosluk-m);
  margin-top: var(--bosluk-12);
}

@media (max-width: 1023px) {
  h3 {
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .islemler {
    flex-wrap: wrap;
    align-items: center;
  }
}
</style>
