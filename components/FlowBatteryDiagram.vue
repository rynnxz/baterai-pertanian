<script setup lang="ts">
import { ref } from 'vue'

const paused = ref(false)
</script>

<template>
  <div class="relative w-full">
    <svg
      viewBox="0 0 560 272"
      class="w-full h-auto max-h-[272px]"
      role="img"
      aria-label="Diagram baterai aliran Vanadium Redox dengan dua tangki elektrolit dan stack membran di tengah"
    >
      <rect x="26" y="44" width="128" height="168" rx="10" fill="#ECE5D6" stroke="#1C231D" stroke-width="2.5" />
      <rect x="34" y="92" width="112" height="112" rx="6" fill="#234B37" opacity="0.88" />
      <text x="90" y="72" text-anchor="middle" style="font-size: 13px; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700" fill="#1C231D">Tangki Anolit</text>
      <text x="90" y="152" text-anchor="middle" style="font-size: 14px; font-family: 'IBM Plex Mono', monospace; font-weight: 600" fill="#F4EFE6">V2+ / V3+</text>
      <text x="90" y="236" text-anchor="middle" style="font-size: 11px; font-family: 'IBM Plex Mono', monospace" fill="#4A544C">Kapasitas = volume tangki</text>

      <rect x="406" y="44" width="128" height="168" rx="10" fill="#ECE5D6" stroke="#1C231D" stroke-width="2.5" />
      <rect x="414" y="92" width="112" height="112" rx="6" fill="#B56609" opacity="0.88" />
      <text x="470" y="72" text-anchor="middle" style="font-size: 13px; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700" fill="#1C231D">Tangki Katolit</text>
      <text x="470" y="152" text-anchor="middle" style="font-size: 14px; font-family: 'IBM Plex Mono', monospace; font-weight: 600" fill="#F4EFE6">V4+ / V5+</text>
      <text x="470" y="236" text-anchor="middle" style="font-size: 11px; font-family: 'IBM Plex Mono', monospace" fill="#4A544C">Tanpa degradasi massa aktif</text>

      <rect x="224" y="52" width="112" height="152" rx="8" fill="#142B20" stroke="#1C231D" stroke-width="2.5" />
      <line x1="280" y1="60" x2="280" y2="196" stroke="#F0AD3C" stroke-width="3" stroke-dasharray="6 4" />
      <text x="280" y="34" text-anchor="middle" style="font-size: 13px; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700" fill="#1C231D">Cell Stack (Daya kW)</text>
      <text x="252" y="134" text-anchor="middle" style="font-size: 11px; font-family: 'IBM Plex Mono', monospace" fill="#C5D1C8">Anoda</text>
      <text x="308" y="134" text-anchor="middle" style="font-size: 11px; font-family: 'IBM Plex Mono', monospace" fill="#F0AD3C">Katoda</text>
      <text x="280" y="190" text-anchor="middle" style="font-size: 10px; font-family: 'IBM Plex Mono', monospace" fill="#F4EFE6">Membran H+</text>

      <path d="M154 98 L224 98" fill="none" stroke="#234B37" stroke-width="4" :class="{ 'flow-line': !paused }" />
      <path d="M224 172 L154 172" fill="none" stroke="#234B37" stroke-width="4" :class="{ 'flow-line': !paused }" />
      <path d="M406 98 L336 98" fill="none" stroke="#B56609" stroke-width="4" :class="{ 'flow-line': !paused }" />
      <path d="M336 172 L406 172" fill="none" stroke="#B56609" stroke-width="4" :class="{ 'flow-line': !paused }" />

      <circle cx="189" cy="172" r="12" fill="#F6F1E7" stroke="#234B37" stroke-width="2.5" />
      <text x="189" y="176" text-anchor="middle" style="font-size: 10px; font-family: 'IBM Plex Mono', monospace; font-weight: 700" fill="#234B37">P1</text>
      <circle cx="371" cy="172" r="12" fill="#F6F1E7" stroke="#B56609" stroke-width="2.5" />
      <text x="371" y="176" text-anchor="middle" style="font-size: 10px; font-family: 'IBM Plex Mono', monospace; font-weight: 700" fill="#B56609">P2</text>
    </svg>
    <button
      type="button"
      class="absolute top-0 right-1 text-[11px] font-mono-num px-2.5 py-1 rounded border border-[#1C231D]/25 bg-[#F6F1E7] text-[#1C231D] cursor-pointer hover:bg-[#ECE5D6] focus-visible:outline-2 focus-visible:outline-[#8E4D04]"
      :aria-pressed="paused"
      @click="paused = !paused"
    >
      {{ paused ? 'Lanjut alir' : 'Jeda alir' }}
    </button>
  </div>
</template>
