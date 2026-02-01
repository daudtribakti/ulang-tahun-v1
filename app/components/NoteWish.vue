<template>
  <div class="fixed inset-0 z-10 flex flex-col items-center justify-center bg-note-bg px-6">
    <p
      ref="textRef"
      class="max-w-md text-center font-serif text-xl italic text-note-accent opacity-0 sm:text-2xl"
    >
      {{ wish }}
    </p>
    <button
      type="button"
      class="mt-12 font-sans text-xs tracking-widest text-note-muted transition hover:text-note-accent focus:outline-none"
      @click="emit('next')"
    >
      Continue
    </button>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ wish: string }>()
const emit = defineEmits<{ (e: 'next'): void }>()
const textRef = ref<HTMLElement | null>(null)

onMounted(async () => {
  if (import.meta.client && textRef.value) {
    const gsap = (await import('gsap')).default
    gsap.to(textRef.value, { opacity: 1, duration: 0.8, ease: 'power2.out' })
  }
})
</script>
