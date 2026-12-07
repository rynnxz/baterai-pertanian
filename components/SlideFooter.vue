<script setup lang="ts">
import { useNav } from '@slidev/client'

defineProps<{
  section: string
}>()

const { currentPage, total } = useNav()
</script>

<template>
  <footer class="slide-footer">
    <span>{{ section }}</span>
    <span>{{ String(currentPage).padStart(2, '0') }} / {{ String(total).padStart(2, '0') }}</span>
  </footer>
</template>
