<template>
  <div class="fixed inset-0 z-10 flex flex-col items-center justify-center bg-note-bg px-6 py-12">
    <p
      ref="textRef"
      class="max-w-lg text-center font-sans text-base leading-relaxed text-note-text/90 opacity-0 sm:text-lg"
    >
      {{ message }}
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
const props = defineProps<{ message: string }>()
const emit = defineEmits<{ (e: 'next'): void }>()
const textRef = ref<HTMLElement | null>(null)

onMounted(async () => {
  if (import.meta.client && textRef.value) {
    const gsap = (await import('gsap')).default
    gsap.to(textRef.value, { opacity: 1, duration: 0.8, ease: 'power2.out' })
  }
})
</script>
