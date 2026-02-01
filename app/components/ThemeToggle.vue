<template>
  <button
    type="button"
    aria-label="Toggle theme"
    class="fixed right-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-note-border bg-note-surface/80 text-note-muted backdrop-blur-sm transition hover:text-note-text focus:outline-none pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)]"
    @click="toggle"
  >
    <span class="text-lg">{{ isDark ? '☀' : '☽' }}</span>
  </button>
</template>

<script setup lang="ts">
import { useTheme } from '../composables/useTheme'

const { isDark, toggle, init } = useTheme()

onMounted(init)
</script>
