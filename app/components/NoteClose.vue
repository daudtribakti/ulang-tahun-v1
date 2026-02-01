<template>
  <div class="fixed inset-0 z-10 flex flex-col items-center justify-center bg-note-bg px-6">
    <p class="font-serif text-lg text-note-text/80">
      {{ signOff }}
    </p>
    <div class="mt-12 flex flex-wrap items-center justify-center gap-6">
      <button
        type="button"
        class="font-sans text-xs tracking-widest text-note-muted transition hover:text-note-accent focus:outline-none"
        @click="emit('replay')"
      >
        Read again
      </button>
      <ShareButtons :friend-name="friendName" />
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ signOff: string; friendName: string }>()
const emit = defineEmits<{ (e: 'replay'): void }>()
</script>
