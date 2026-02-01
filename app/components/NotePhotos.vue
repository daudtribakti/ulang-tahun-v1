<template>
  <div class="fixed inset-0 z-10 flex flex-col items-center justify-center bg-note-bg px-6 py-12">
    <div class="grid w-full max-w-2xl grid-cols-3 gap-2 sm:gap-4">
      <button
        v-for="photo in photos"
        :key="photo.id"
        type="button"
        class="aspect-[4/3] overflow-hidden rounded-sm bg-note-surface focus:outline-none focus:ring-1 focus:ring-note-accent/50"
        @click="openModal(photo)"
      >
        <img
          :src="photo.src"
          :alt="photo.alt"
          loading="lazy"
          class="h-full w-full object-cover opacity-90 transition hover:opacity-100"
        />
      </button>
    </div>
    <button
      type="button"
      class="mt-10 font-sans text-xs tracking-widest text-note-muted transition hover:text-note-accent focus:outline-none"
      @click="emit('next')"
    >
      Continue
    </button>

    <Teleport to="body">
      <Transition name="fade">
        <div
          v-if="selected"
          class="fixed inset-0 z-[80] flex items-center justify-center bg-black/95 p-4"
          @click.self="closeModal"
        >
          <button
            type="button"
            class="absolute right-4 top-4 text-note-text/60 transition hover:text-note-text focus:outline-none"
            aria-label="Tutup"
            @click="closeModal"
          >
            <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
          <img
            :src="selected.src"
            :alt="selected.alt"
            class="max-h-[90vh] w-auto max-w-full object-contain"
            @click.stop
          />
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import type { BirthdayPhoto } from '../composables/useBirthdayData'

const props = defineProps<{ photos: BirthdayPhoto[] }>()
const emit = defineEmits<{ (e: 'next'): void }>()
const selected = ref<BirthdayPhoto | null>(null)

function openModal(photo: BirthdayPhoto) {
  selected.value = photo
  if (import.meta.client) document.body.style.overflow = 'hidden'
}

function closeModal() {
  selected.value = null
  if (import.meta.client) document.body.style.overflow = ''
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
