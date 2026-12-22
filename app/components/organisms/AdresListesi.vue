<script setup lang="ts">
import type { KayitliAdres } from '~/types/adres'

// Kayıtlı adres kartları, boş durum ve silmeden önce onay. Veri ve kayıt işlemi üst sayfada.
defineProps<{ liste: KayitliAdres[]; silHata?: string; islemde?: boolean }>()
const emit = defineEmits<{ ekle: []; duzenle: [KayitliAdres]; sil: [string] }>()

const silinecek = ref<string | null>(null)

function onayla(id: string) {
  emit('sil', id)
  silinecek.value = null
}
</script>

<template>
  <div>
    <DurumKutusu
      v-if="liste.length === 0"
      baslik="HENÜZ KAYITLI ADRESİN YOK"
      aciklama="Siparişlerinde kullanmak için bir teslimat adresi ekleyebilirsin."
      dugme="YENİ ADRES EKLE"
      @eylem="emit('ekle')"
    />

    <template v-else>
      <BaseError v-if="silHata" boyut="12" class="hata">{{ silHata }}</BaseError>

      <div class="izgara">
        <AdresKarti
          v-for="a in liste"
          :key="a.id"
          :adres="a"
          :silme-onayi="silinecek === a.id"
          :pasif="islemde"
          @duzenle="emit('duzenle', a)"
          @sil="silinecek = a.id"
          @sil-onayla="onayla(a.id)"
          @sil-vazgec="silinecek = null"
        />
      </div>
    </template>
  </div>
</template>

<style scoped>
.izgara {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: var(--bosluk-m);
}

.hata {
  margin: 0 0 var(--bosluk-m);
}

@media (max-width: 767px) {
  .izgara {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
