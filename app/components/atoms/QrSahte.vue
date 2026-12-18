<script setup lang="ts">
const props = defineProps<{ tohum: string }>()
const N = 21

const hucreler = computed(() => {
  let h = 2166136261
  for (const c of props.tohum || 'x') {
    h ^= c.charCodeAt(0)
    h = Math.imul(h, 16777619)
  }

  const liste: { x: number; y: number }[] = []
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const kose = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13)
      if (kose) continue
      h = Math.imul(h ^ (h >>> 15), 2246822507)
      h ^= h >>> 13
      if (h & 1) liste.push({ x, y })
    }
  }
  return liste
})

const koseler = [
  { x: 0, y: 0 },
  { x: 14, y: 0 },
  { x: 0, y: 14 }
]
</script>

<template>
  <svg viewBox="0 0 21 21" width="58" height="58" shape-rendering="crispEdges" aria-hidden="true">
    <rect width="21" height="21" fill="#fff" />
    <g v-for="k in koseler" :key="`${k.x}-${k.y}`">
      <rect :x="k.x" :y="k.y" width="7" height="7" fill="#000" />
      <rect :x="k.x + 1" :y="k.y + 1" width="5" height="5" fill="#fff" />
      <rect :x="k.x + 2" :y="k.y + 2" width="3" height="3" fill="#000" />
    </g>
    <rect v-for="c in hucreler" :key="`${c.x}-${c.y}`" :x="c.x" :y="c.y" width="1" height="1" fill="#000" />
  </svg>
</template>