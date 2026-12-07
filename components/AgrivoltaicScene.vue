<script setup lang="ts">
import { ref } from 'vue'

const paused = ref(false)
</script>

<template>
  <div class="relative w-full">
    <svg
      viewBox="0 0 560 280"
      class="w-full h-auto"
      role="img"
      aria-label="Ilustrasi agrivoltaik: panel surya terangkat di atas tanaman mengalirkan listrik ke baterai LFP dan pompa irigasi"
    >
      <circle cx="72" cy="48" r="24" fill="#E89D24" />
      <g stroke="#B56609" stroke-width="2" opacity="0.7">
        <line x1="94" y1="68" x2="148" y2="108" :class="{ 'flow-line-slow': !paused }" />
        <line x1="102" y1="54" x2="215" y2="102" :class="{ 'flow-line-slow': !paused }" />
      </g>

      <polygon points="108,118 242,92 252,102 118,128" fill="#173225" stroke="#1C231D" stroke-width="2" />
      <polygon points="246,118 380,92 390,102 256,128" fill="#173225" stroke="#1C231D" stroke-width="2" />
      <line x1="176" y1="114" x2="176" y2="232" stroke="#5C4332" stroke-width="5" />
      <line x1="314" y1="114" x2="314" y2="232" stroke="#5C4332" stroke-width="5" />
      <text x="195" y="80" text-anchor="middle" style="font-size: 11.5px; font-family: 'IBM Plex Mono', monospace; font-weight: 600" fill="#173225">Panel Bifasial (tinggi ±5 m)</text>

      <rect x="28" y="232" width="356" height="26" rx="4" fill="#5C4332" />

      <g v-for="x in [72, 114, 152, 206, 248, 286, 342]" :key="x">
        <path :d="`M${x} 232 L${x} 202`" stroke="#234B37" stroke-width="3" />
        <path :d="`M${x} 214 Q${x - 14} 202 ${x - 18} 212 Q${x - 8} 220 ${x} 214`" fill="#3D7A56" />
        <path :d="`M${x} 208 Q${x + 14} 196 ${x + 18} 206 Q${x + 8} 214 ${x} 208`" fill="#234B37" />
      </g>
      <text x="206" y="249" text-anchor="middle" style="font-size: 11px; font-family: 'IBM Plex Mono', monospace" fill="#F4EFE6">Tanaman teduh parsial + hemat air</text>

      <path d="M384 100 L446 100 L446 136" fill="none" stroke="#B56609" stroke-width="3.5" :class="{ 'flow-line': !paused }" />

      <rect x="410" y="138" width="122" height="50" rx="8" fill="#142B20" stroke="#1C231D" stroke-width="2" />
      <rect x="420" y="152" width="14" height="22" rx="2" fill="#F0AD3C" />
      <rect x="438" y="152" width="14" height="22" rx="2" fill="#F0AD3C" />
      <text x="492" y="160" text-anchor="middle" style="font-size: 11.5px; font-family: 'IBM Plex Mono', monospace; font-weight: 600" fill="#F4EFE6">Baterai</text>
      <text x="492" y="176" text-anchor="middle" style="font-size: 10.5px; font-family: 'IBM Plex Mono', monospace" fill="#C5D1C8">LFP</text>

      <path d="M471 188 L471 214" fill="none" stroke="#234B37" stroke-width="3.5" :class="{ 'flow-line': !paused }" />
      <rect x="410" y="216" width="122" height="40" rx="8" fill="#ECE5D6" stroke="#1C231D" stroke-width="2" />
      <text x="471" y="240" text-anchor="middle" style="font-size: 12px; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700" fill="#1C231D">Pompa Irigasi</text>
    </svg>
    <button
      type="button"
      class="absolute top-1 right-1 text-[11px] font-mono-num px-2.5 py-1 rounded border border-[#1C231D]/25 bg-[#F6F1E7] text-[#1C231D] cursor-pointer hover:bg-[#ECE5D6] focus-visible:outline-2 focus-visible:outline-[#8E4D04]"
      :aria-pressed="paused"
      @click="paused = !paused"
    >
      {{ paused ? 'Lanjut alir' : 'Jeda alir' }}
    </button>
  </div>
</template>
