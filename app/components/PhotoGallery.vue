<template>
  <section class="relative bg-birthday-cream dark:bg-birthday-dark-bg px-4 py-20">
    <p class="mb-12 text-center font-display text-3xl font-bold text-birthday-gold dark:text-birthday-dark-accent sm:text-4xl">
      Galeri Kenangan 📸
    </p>

    <div class="mx-auto grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
      <button
        v-for="photo in photos"
        :key="photo.id"
        type="button"
        class="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-gray-200 dark:bg-birthday-dark-card shadow-lg transition hover:scale-[1.02] hover:shadow-xl active:scale-[0.98]"
        @click="openModal(photo)"
      >
        <img
          :src="photo.src"
          :alt="photo.alt"
          loading="lazy"
          class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <div
          v-if="photo.caption"
          class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 text-left text-sm text-white opacity-0 transition group-hover:opacity-100"
        >
          {{ photo.caption }}
        </div>
      </button>
    </div>

    <!-- Fullscreen modal -->
    <Teleport to="body">
      <Transition name="modal">
        <div
          v-if="selected"
          class="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4"
          @click.self="closeModal"
        >
          <button
            type="button"
            class="absolute right-4 top-4 z-10 rounded-full bg-white/20 p-2 text-white backdrop-blur transition hover:bg-white/30"
            aria-label="Close"
            @click="closeModal"
          >
            <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
          <div class="relative max-h-[90vh] max-w-4xl">
            <img
              :src="selected.src"
              :alt="selected.alt"
              class="max-h-[90vh] w-auto rounded-xl object-contain shadow-2xl"
              @click.stop
            />
            <p v-if="selected.caption" class="mt-2 text-center text-white">
              {{ selected.caption }}
            </p>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<script setup lang="ts">
import type { BirthdayPhoto } from '../composables/useBirthdayData'

const props = defineProps<{ photos: BirthdayPhoto[] }>()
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
.modal-enter-active img,
.modal-leave-active img {
  transition: transform 0.3s ease;
}
.modal-enter-from img,
.modal-leave-to img {
  transform: scale(0.9);
}
</style>
