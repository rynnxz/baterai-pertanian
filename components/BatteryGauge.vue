<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useIsSlideActive } from '@slidev/client'

const props = withDefaults(defineProps<{
  startLevel?: number
  endLevel?: number
  safeFloor?: number | null
  label?: string
  sublabel?: string
  dark?: boolean
  duration?: number
}>(), {
  startLevel: 18,
  endLevel: 85,
  safeFloor: null,
  label: 'Muatan',
  sublabel: '',
  dark: false,
  duration: 680,
})

const isActive = useIsSlideActive()
const level = ref(props.endLevel)
let rafId: number | null = null

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function animate() {
  if (rafId !== null) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
  if (prefersReducedMotion()) {
    level.value = props.endLevel
    return
  }
  const t0 = performance.now()
  level.value = props.startLevel
  const tick = (now: number) => {
    const p = Math.min((now - t0) / props.duration, 1)
    const eased = 1 - Math.pow(1 - p, 3)
    level.value = props.startLevel + (props.endLevel - props.startLevel) * eased
    if (p < 1) {
      rafId = requestAnimationFrame(tick)
    }
    else {
      level.value = props.endLevel
      rafId = null
    }
  }
  rafId = requestAnimationFrame(tick)
}

watch(isActive, (active) => {
  if (active)
    animate()
})

onMounted(() => {
  if (isActive.value)
    animate()
})

onBeforeUnmount(() => {
  if (rafId !== null)
    cancelAnimationFrame(rafId)
})

const fillColor = computed(() => {
  if (props.safeFloor !== null && level.value <= props.safeFloor + 4)
    return '#C85A28'
  if (level.value >= 70)
    return props.dark ? '#5AB074' : '#234B37'
  return props.dark ? '#F0AD3C' : '#B56609'
})

const fillHeight = computed(() => Math.max(0, Math.min(100, level.value)) * 1.48)
const fillY = computed(() => 182 - fillHeight.value)
const floorY = computed(() => (props.safeFloor !== null ? 182 - props.safeFloor * 1.48 : 0))
</script>

<template>
  <div class="inline-flex flex-col items-center gap-2">
    <svg
      viewBox="0 0 140 206"
      width="140"
      height="206"
      role="img"
      :aria-label="`${label}: ${Math.round(level)} persen`"
    >
      <rect x="46" y="8" width="48" height="14" rx="4" :fill="dark ? '#C5D1C8' : '#1C231D'" />
      <rect
        x="20"
        y="22"
        width="100"
        height="170"
        rx="12"
        :fill="dark ? '#10241A' : '#ECE5D6'"
        :stroke="dark ? '#C5D1C8' : '#1C231D'"
        stroke-width="3.5"
      />
      <rect
        x="30"
        :y="fillY"
        width="80"
        :height="fillHeight"
        rx="6"
        :fill="fillColor"
      />
      <line
        v-for="n in 4"
        :key="n"
        x1="30"
        :y1="34 + n * 29.6"
        x2="110"
        :y2="34 + n * 29.6"
        :stroke="dark ? '#142B20' : '#F6F1E7'"
        stroke-width="2.5"
        opacity="0.7"
      />
      <g v-if="safeFloor !== null">
        <line
          x1="14"
          :y1="floorY"
          x2="126"
          :y2="floorY"
          stroke="#C85A28"
          stroke-width="2"
          stroke-dasharray="5 4"
        />
        <text
          x="70"
          :y="floorY - 6"
          text-anchor="middle"
          style="font-size: 10px; font-family: 'IBM Plex Mono', monospace; font-weight: 600"
          :fill="dark ? '#F4EFE6' : '#1C231D'"
        >
          Batas DoD {{ safeFloor }}%
        </text>
      </g>
      <text
        x="70"
        y="174"
        text-anchor="middle"
        style="font-size: 16px; font-family: 'IBM Plex Mono', monospace; font-weight: 600"
        :fill="level > 22 ? '#F4EFE6' : (dark ? '#F4EFE6' : '#1C231D')"
      >
        {{ Math.round(level) }}%
      </text>
    </svg>
    <div class="text-center">
      <div class="font-display font-bold text-base">{{ label }}</div>
      <div v-if="sublabel" class="text-xs text-muted">{{ sublabel }}</div>
    </div>
  </div>
</template>
