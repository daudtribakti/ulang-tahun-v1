<template>
  <div class="fixed inset-0 z-10 flex flex-col items-center justify-center overflow-hidden bg-birthday-cream dark:bg-birthday-dark-bg px-4 py-8">
    <p class="mb-6 font-display text-2xl font-bold text-birthday-gold dark:text-birthday-dark-accent">
      Galeri Kenangan 📸
    </p>

    <div class="flex flex-1 snap-x snap-mandatory gap-4 overflow-x-auto pb-4 scroll-smooth">
      <button
        v-for="photo in props.photos"
        :key="photo.id"
        type="button"
        class="h-64 w-48 flex-shrink-0 snap-center overflow-hidden rounded-2xl bg-gray-200 shadow-lg transition hover:scale-105 active:scale-95 dark:bg-birthday-dark-card"
        @click="openModal(photo)"
      >
        <img
          :src="photo.src"
          :alt="photo.alt"
          loading="lazy"
          class="h-full w-full object-cover"
        />
      </button>
    </div>

    <button
      type="button"
      class="mt-6 rounded-2xl bg-birthday-gold px-8 py-4 font-display text-xl font-semibold text-white shadow-lg transition hover:scale-105 active:scale-95"
      @click="emit('next')"
    >
      Lanjut →
    </button>

    <!-- Modal foto -->
    <Teleport to="body">
      <Transition name="modal">
        <div
          v-if="selected"
          class="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4"
          @click.self="closeModal"
        >
          <button
            type="button"
            class="absolute right-4 top-4 rounded-full bg-white/20 p-2 text-white"
            aria-label="Tutup"
            @click="closeModal"
          >
            <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
          <img
            :src="selected.src"
            :alt="selected.alt"
            class="max-h-[90vh] w-auto rounded-xl object-contain"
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
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>
