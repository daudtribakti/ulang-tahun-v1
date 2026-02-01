<template>
  <div
    class="fixed inset-0 z-10 flex flex-col items-center justify-center bg-note-bg px-6"
    @click="emit('next')"
  >
    <p class="font-sans text-sm uppercase tracking-[0.3em] text-note-muted">
      You have one note
    </p>
    <button
      type="button"
      class="mt-8 font-sans text-sm tracking-widest text-note-accent underline-offset-4 transition hover:underline focus:outline-none"
      @click.stop="emit('next')"
    >
      Tap to open
    </button>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{ (e: 'next'): void }>()
</script>
