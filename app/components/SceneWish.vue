<template>
  <div class="fixed inset-0 z-10 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-birthday-mint/40 via-birthday-sky/30 to-birthday-lavender/40 dark:from-birthday-dark-card dark:to-birthday-dark-bg px-4 py-12">
    <div
      ref="cardRef"
      class="max-w-lg rounded-3xl bg-white/90 p-8 shadow-2xl dark:bg-birthday-dark-card/90 opacity-0"
    >
      <p class="mb-6 font-display text-2xl font-bold text-birthday-gold dark:text-birthday-dark-accent">
        Doa & Harapan 🙏
      </p>
      <p class="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
        {{ wishPrayer }}
      </p>
    </div>
    <button
      type="button"
      class="mt-8 rounded-2xl bg-birthday-gold px-8 py-4 font-display text-xl font-semibold text-white shadow-lg transition hover:scale-105 active:scale-95"
      @click="emit('next')"
    >
      Lanjut →
    </button>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ wishPrayer: string }>()
const emit = defineEmits<{ (e: 'next'): void }>()
const cardRef = ref<HTMLElement | null>(null)

onMounted(async () => {
  if (import.meta.client && cardRef.value) {
    const gsap = (await import('gsap')).default
    gsap.fromTo(cardRef.value, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' })
  }
})
</script>
