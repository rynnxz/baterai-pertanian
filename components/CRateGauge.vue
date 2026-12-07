<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useIsSlideActive } from '@slidev/client'

const props = withDefaults(defineProps<{
  crate: number
  maxCrate?: number
  currentText: string
  label: string
  sublabel?: string
  tone?: 'green' | 'amber' | 'rust'
  dark?: boolean
  duration?: number
  delayMs?: number
}>(), {
  maxCrate: 10,
  sublabel: '',
  tone: 'amber',
  dark: false,
  duration: 620,
  delayMs: 0,
})

const isActive = useIsSlideActive()
const animatedRatio = ref(Math.min(1, Math.max(0, props.crate / props.maxCrate)))
let rafId: number | null = null
let timerId: ReturnType<typeof setTimeout> | null = null

const targetRatio = computed(() => Math.min(1, Math.max(0.03, props.crate / props.maxCrate)))

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function clearTimers() {
  if (rafId !== null) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
  if (timerId !== null) {
    clearTimeout(timerId)
    timerId = null
  }
}

function animate() {
  clearTimers()
  if (prefersReducedMotion()) {
    animatedRatio.value = targetRatio.value
    return
  }
  animatedRatio.value = 0
  const start = () => {
    const t0 = performance.now()
    const goal = targetRatio.value
    const tick = (now: number) => {
      const p = Math.min((now - t0) / props.duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      animatedRatio.value = goal * eased
      if (p < 1) {
        rafId = requestAnimationFrame(tick)
      }
      else {
        animatedRatio.value = goal
        rafId = null
      }
    }
    rafId = requestAnimationFrame(tick)
  }
  if (props.delayMs > 0) {
    timerId = setTimeout(start, props.delayMs)
  }
  else {
    start()
  }
}

watch(isActive, (active) => {
  if (active)
    animate()
})

onMounted(() => {
  if (isActive.value)
    animate()
})

onBeforeUnmount(clearTimers)

const arcRadius = 56
const semiCircumference = Math.PI * arcRadius
const dashOffset = computed(() => semiCircumference * (1 - animatedRatio.value))

// Needle angle: -90deg (left, 0) to +90deg (right, max)
const needleAngle = computed(() => -90 + animatedRatio.value * 180)

const strokeColor = computed(() => {
  if (props.tone === 'green')
    return props.dark ? '#66C784' : '#1B5E3A'
  if (props.tone === 'rust')
    return props.dark ? '#F7926A' : '#A63414'
  return props.dark ? '#F0AD3C' : '#8E4D04'
})

const trackColor = computed(() => (props.dark ? 'rgba(244, 239, 230, 0.16)' : 'rgba(28, 35, 29, 0.14)'))
const inkColor = computed(() => (props.dark ? '#F4EFE6' : '#1C231D'))
const mutedColor = computed(() => (props.dark ? '#C5D1C8' : '#4A544C'))
</script>

<template>
  <div class="inline-flex flex-col items-center">
    <svg
      viewBox="0 0 156 114"
      width="156"
      height="114"
      role="img"
      :aria-label="`${label}: ${crate}C, arus ${currentText}`"
    >
      <!-- Semi-circle track -->
      <path
        d="M 22 76 A 56 56 0 0 1 134 76"
        fill="none"
        :stroke="trackColor"
        stroke-width="10"
        stroke-linecap="round"
      />
      <!-- Active arc -->
      <path
        d="M 22 76 A 56 56 0 0 1 134 76"
        fill="none"
        :stroke="strokeColor"
        stroke-width="10"
        stroke-linecap="round"
        :stroke-dasharray="semiCircumference"
        :stroke-dashoffset="dashOffset"
      />
      <!-- Scale tick labels -->
      <text
        x="14"
        y="91"
        text-anchor="start"
        :fill="mutedColor"
        style="font-size: 9px; font-family: 'IBM Plex Mono', monospace; font-weight: 600"
      >
        0C
      </text>
      <text
        x="142"
        y="91"
        text-anchor="end"
        :fill="mutedColor"
        style="font-size: 9px; font-family: 'IBM Plex Mono', monospace; font-weight: 600"
      >
        {{ maxCrate }}C
      </text>
      <!-- Center C-rate readout placed cleanly inside upper arc -->
      <text
        x="78"
        y="48"
        text-anchor="middle"
        :fill="strokeColor"
        style="font-size: 16px; font-family: 'IBM Plex Mono', monospace; font-weight: 700"
      >
        {{ crate }}C
      </text>
      <!-- Needle -->
      <g :transform="`translate(78, 76) rotate(${needleAngle})`">
        <line
          x1="0"
          y1="0"
          x2="0"
          y2="-36"
          :stroke="inkColor"
          stroke-width="2.5"
          stroke-linecap="round"
        />
        <circle cx="0" cy="0" r="4.5" :fill="strokeColor" />
      </g>
      <!-- Current readout placed cleanly below hub (zero needle overlap) -->
      <text
        x="78"
        y="107"
        text-anchor="middle"
        :fill="mutedColor"
        style="font-size: 10px; font-family: 'IBM Plex Mono', monospace; font-weight: 600"
      >
        {{ currentText }}
      </text>
    </svg>
    <div class="text-center mt-0.5">
      <div class="font-display font-bold text-sm leading-tight">{{ label }}</div>
      <div v-if="sublabel" class="text-[11px] text-muted leading-snug">{{ sublabel }}</div>
    </div>
  </div>
</template>
