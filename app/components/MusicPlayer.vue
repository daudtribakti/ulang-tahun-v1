<template>
  <button
    type="button"
    aria-label="Toggle music"
    class="fixed left-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-note-border bg-note-surface/80 text-note-muted backdrop-blur-sm transition hover:text-note-text focus:outline-none pt-[env(safe-area-inset-top)] pl-[env(safe-area-inset-left)]"
    :class="{ 'opacity-60': playing }"
    @click="toggle"
  >
    <span class="text-lg">{{ playing ? '♪' : '♫' }}</span>
  </button>
</template>

<script setup lang="ts">
const playing = ref(false)

function toggle() {
  playing.value = !playing.value
}
</script>
