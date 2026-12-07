<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useIsSlideActive } from '@slidev/client'

const isActive = useIsSlideActive()
const drawn = ref(false)

function trigger() {
  drawn.value = false
  requestAnimationFrame(() => {
    drawn.value = true
  })
}

watch(isActive, (active) => {
  if (active)
    trigger()
})

onMounted(() => {
  if (isActive.value)
    trigger()
})
</script>

<template>
  <svg
    viewBox="0 0 540 245"
    class="w-full h-auto"
    role="img"
    aria-label="Grafik beban arus: superkapasitor menyerap lonjakan daya start motor sementara baterai Li-ion mengalir stabil"
  >
    <line x1="48" y1="28" x2="48" y2="196" stroke="#C5D1C8" stroke-width="1.5" opacity="0.6" />
    <line x1="48" y1="196" x2="514" y2="196" stroke="#C5D1C8" stroke-width="1.5" opacity="0.6" />
    <line x1="48" y1="138" x2="514" y2="138" stroke="#C5D1C8" stroke-width="1" stroke-dasharray="4 5" opacity="0.3" />
    <line x1="48" y1="80" x2="514" y2="80" stroke="#C5D1C8" stroke-width="1" stroke-dasharray="4 5" opacity="0.3" />

    <text x="16" y="118" transform="rotate(-90 16 118)" text-anchor="middle" style="font-size: 11px; font-family: 'IBM Plex Mono', monospace" fill="#C5D1C8">Arus (A)</text>
    <text x="485" y="216" text-anchor="end" style="font-size: 11px; font-family: 'IBM Plex Mono', monospace" fill="#C5D1C8">Waktu operasi</text>

    <path
      d="M52 162 L116 162 L134 46 L154 158 L266 156 L284 62 L304 156 L402 158 L418 76 L436 160 L508 160"
      fill="none"
      stroke="#F0AD3C"
      stroke-width="3.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-dasharray="900"
      :stroke-dashoffset="drawn ? 0 : 900"
      style="transition: stroke-dashoffset 680ms cubic-bezier(0.22, 1, 0.36, 1);"
    />

    <path
      d="M52 164 C115 162, 145 144, 188 148 C255 152, 285 144, 338 148 C395 152, 435 148, 508 152"
      fill="none"
      stroke="#5AB074"
      stroke-width="3.5"
      stroke-linecap="round"
      stroke-dasharray="600"
      :stroke-dashoffset="drawn ? 0 : 600"
      style="transition: stroke-dashoffset 680ms cubic-bezier(0.22, 1, 0.36, 1) 180ms;"
    />

    <text x="148" y="38" style="font-size: 11.5px; font-family: 'IBM Plex Mono', monospace; font-weight: 600" fill="#F0AD3C">Lonjakan start -> Superkapasitor</text>
    <text x="275" y="132" style="font-size: 11.5px; font-family: 'IBM Plex Mono', monospace; font-weight: 600" fill="#5AB074">Beban rata -> Baterai Li-ion</text>

    <g transform="translate(56, 224)">
      <rect x="0" y="-8" width="14" height="4" rx="2" fill="#F0AD3C" />
      <text x="20" y="-2" style="font-size: 11px; font-family: 'Plus Jakarta Sans', sans-serif" fill="#F4EFE6">Puncak daya sesaat</text>
      <rect x="176" y="-8" width="14" height="4" rx="2" fill="#5AB074" />
      <text x="196" y="-2" style="font-size: 11px; font-family: 'Plus Jakarta Sans', sans-serif" fill="#F4EFE6">Suplai energi kontinu</text>
    </g>
  </svg>
</template>
