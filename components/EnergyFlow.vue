<script setup lang="ts">
import { ref } from 'vue'

const paused = ref(false)
</script>

<template>
  <div class="relative w-full">
    <svg
      viewBox="0 0 680 252"
      class="w-full h-auto max-h-[252px]"
      role="img"
      aria-label="Diagram mikrogrid hibrida pertanian: surya, biogas, dan mikrohidro mengisi baterai lalu menyuplai pompa, cold storage, dan traktor V2G"
    >
      <g>
        <rect x="14" y="16" width="150" height="54" rx="8" fill="#ECE5D6" stroke="#1C231D" stroke-width="2" />
        <text x="89" y="40" text-anchor="middle" style="font-size: 13px; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700" fill="#1C231D">Surya (PV)</text>
        <text x="89" y="58" text-anchor="middle" style="font-size: 10.5px; font-family: 'IBM Plex Mono', monospace" fill="#4A544C">Siang hari</text>

        <rect x="14" y="98" width="150" height="54" rx="8" fill="#ECE5D6" stroke="#1C231D" stroke-width="2" />
        <text x="89" y="122" text-anchor="middle" style="font-size: 13px; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700" fill="#1C231D">Biogas / Biomassa</text>
        <text x="89" y="140" text-anchor="middle" style="font-size: 10.5px; font-family: 'IBM Plex Mono', monospace" fill="#4A544C">Sesuai jadwal</text>

        <rect x="14" y="180" width="150" height="54" rx="8" fill="#ECE5D6" stroke="#1C231D" stroke-width="2" />
        <text x="89" y="204" text-anchor="middle" style="font-size: 13px; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700" fill="#1C231D">Mikrohidro / Angin</text>
        <text x="89" y="222" text-anchor="middle" style="font-size: 10.5px; font-family: 'IBM Plex Mono', monospace" fill="#4A544C">Lokasi spesifik</text>
      </g>

      <path d="M164 43 C214 43, 214 108, 260 108" fill="none" stroke="#B56609" stroke-width="3" :class="{ 'flow-line': !paused }" />
      <path d="M164 125 L260 125" fill="none" stroke="#234B37" stroke-width="3" :class="{ 'flow-line': !paused }" />
      <path d="M164 207 C214 207, 214 142, 260 142" fill="none" stroke="#5C4332" stroke-width="3" :class="{ 'flow-line': !paused }" />

      <rect x="260" y="60" width="160" height="130" rx="12" fill="#142B20" stroke="#1C231D" stroke-width="2.5" />
      <text x="340" y="90" text-anchor="middle" style="font-size: 13px; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700" fill="#F0AD3C">BESS + Kontrol SOC</text>
      <rect x="292" y="104" width="96" height="34" rx="5" fill="#1D3A2C" stroke="#C5D1C8" stroke-width="1.5" />
      <rect x="298" y="110" width="22" height="22" rx="2" fill="#5AB074" />
      <rect x="324" y="110" width="22" height="22" rx="2" fill="#5AB074" />
      <rect x="350" y="110" width="22" height="22" rx="2" fill="#F0AD3C" />
      <text x="340" y="160" text-anchor="middle" style="font-size: 11px; font-family: 'IBM Plex Mono', monospace" fill="#F4EFE6">LFP / Sodium / Flow</text>
      <text x="340" y="176" text-anchor="middle" style="font-size: 10px; font-family: 'IBM Plex Mono', monospace" fill="#C5D1C8">Penyangga beban</text>

      <path d="M420 106 C468 106, 468 43, 516 43" fill="none" stroke="#234B37" stroke-width="3" :class="{ 'flow-line': !paused }" />
      <path d="M420 125 L516 125" fill="none" stroke="#234B37" stroke-width="3" :class="{ 'flow-line': !paused }" />
      <path d="M420 144 C468 144, 468 202, 516 202" fill="none" stroke="#B56609" stroke-width="3" :class="{ 'flow-line': !paused }" />
      <path d="M516 214 C468 214, 468 156, 420 156" fill="none" stroke="#5AB074" stroke-width="2" :class="{ 'flow-line-slow': !paused }" />

      <g>
        <rect x="516" y="16" width="150" height="54" rx="8" fill="#ECE5D6" stroke="#1C231D" stroke-width="2" />
        <text x="591" y="40" text-anchor="middle" style="font-size: 13px; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700" fill="#1C231D">Pompa &amp; Irigasi</text>
        <text x="591" y="58" text-anchor="middle" style="font-size: 10.5px; font-family: 'IBM Plex Mono', monospace" fill="#4A544C">Air presisi</text>

        <rect x="516" y="98" width="150" height="54" rx="8" fill="#ECE5D6" stroke="#1C231D" stroke-width="2" />
        <text x="591" y="122" text-anchor="middle" style="font-size: 13px; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700" fill="#1C231D">Cold Storage</text>
        <text x="591" y="140" text-anchor="middle" style="font-size: 10.5px; font-family: 'IBM Plex Mono', monospace" fill="#4A544C">Tekan susut panen</text>

        <rect x="516" y="180" width="150" height="54" rx="8" fill="#ECE5D6" stroke="#1C231D" stroke-width="2" />
        <text x="591" y="204" text-anchor="middle" style="font-size: 13px; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700" fill="#1C231D">Traktor &amp; V2G</text>
        <text x="591" y="222" text-anchor="middle" style="font-size: 10.5px; font-family: 'IBM Plex Mono', monospace" fill="#8E4D04">Dua arah (cadangan)</text>
      </g>
    </svg>
    <button
      type="button"
      class="absolute -top-2 right-1 text-[11px] font-mono-num px-2.5 py-1 rounded border border-[#1C231D]/25 bg-[#F6F1E7] text-[#1C231D] cursor-pointer hover:bg-[#ECE5D6] focus-visible:outline-2 focus-visible:outline-[#8E4D04]"
      :aria-pressed="paused"
      @click="paused = !paused"
    >
      {{ paused ? 'Lanjut alir' : 'Jeda alir' }}
    </button>
  </div>
</template>
