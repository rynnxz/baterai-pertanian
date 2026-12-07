<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useIsSlideActive } from '@slidev/client'

const props = withDefaults(defineProps<{
  label: string
  valueText: string
  percent: number
  tone?: 'green' | 'amber' | 'soil' | 'muted'
  dark?: boolean
  delayMs?: number
}>(), {
  tone: 'green',
  dark: false,
  delayMs: 0,
})

const isActive = useIsSlideActive()
const shown = ref(false)

function trigger() {
  shown.value = false
  requestAnimationFrame(() => {
    shown.value = true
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

const barColor = computed(() => {
  if (props.tone === 'amber')
    return props.dark ? '#F0AD3C' : '#B56609'
  if (props.tone === 'soil')
    return props.dark ? '#C99875' : '#6D4C38'
  if (props.tone === 'muted')
    return props.dark ? '#8BA092' : '#6A756C'
  return props.dark ? '#5AB074' : '#1F4B35'
})
</script>

<template>
  <div class="w-full">
    <div class="flex justify-between items-baseline text-sm mb-1.5">
      <span class="font-medium">{{ label }}</span>
      <span class="font-mono-num text-xs font-semibold">{{ valueText }}</span>
    </div>
    <div
      class="w-full h-3 rounded-sm overflow-hidden"
      :style="{ background: dark ? 'rgba(244,239,230,0.14)' : 'rgba(28,35,29,0.12)' }"
    >
      <div
        class="h-full rounded-sm"
        :style="{
          width: shown ? `${Math.min(100, Math.max(4, percent))}%` : '0%',
          backgroundColor: barColor,
          transition: `width 560ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
        }"
      />
    </div>
  </div>
</template>
