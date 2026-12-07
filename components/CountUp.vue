<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useIsSlideActive } from '@slidev/client'

const props = withDefaults(defineProps<{
  to: number
  from?: number
  duration?: number
  decimals?: number
  prefix?: string
  suffix?: string
  locale?: string
}>(), {
  from: 0,
  duration: 650,
  decimals: 0,
  prefix: '',
  suffix: '',
  locale: 'id-ID',
})

const isActive = useIsSlideActive()
const current = ref(props.to)
let rafId: number | null = null

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function run() {
  if (rafId !== null) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
  if (prefersReducedMotion()) {
    current.value = props.to
    return
  }
  const start = performance.now()
  const delta = props.to - props.from
  current.value = props.from

  const tick = (now: number) => {
    const progress = Math.min((now - start) / props.duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3)
    current.value = props.from + delta * eased
    if (progress < 1) {
      rafId = requestAnimationFrame(tick)
    }
    else {
      current.value = props.to
      rafId = null
    }
  }
  rafId = requestAnimationFrame(tick)
}

watch(isActive, (active) => {
  if (active)
    run()
})

onMounted(() => {
  if (isActive.value)
    run()
})

onBeforeUnmount(() => {
  if (rafId !== null)
    cancelAnimationFrame(rafId)
})

const formatted = computed(() => {
  const num = Number(current.value.toFixed(props.decimals))
  return `${props.prefix}${num.toLocaleString(props.locale, {
    minimumFractionDigits: props.decimals,
    maximumFractionDigits: props.decimals,
  })}${props.suffix}`
})
</script>

<template>
  <span class="font-mono-num">{{ formatted }}</span>
</template>
