<template>
  <section
    ref="sectionRef"
    class="relative min-h-[50vh] overflow-hidden px-4 py-20"
  >
    <!-- Gradient + glow background -->
    <div class="absolute inset-0 bg-gradient-to-br from-birthday-mint/50 via-birthday-sky/30 to-birthday-lavender/50 dark:from-birthday-dark-card/80 dark:via-birthday-dark-bg dark:to-birthday-dark-card/80" />
    <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(212,165,116,0.15)_0%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_50%_50%,rgba(232,213,183,0.1)_0%,transparent_70%)]" />

    <!-- Floating particles -->
    <div class="pointer-events-none absolute inset-0">
      <div
        v-for="i in 15"
        :key="i"
        class="absolute h-1 w-1 rounded-full bg-birthday-gold/40 dark:bg-birthday-dark-accent/30 animate-float"
        :style="{ left: (i * 6 + 10) + '%', top: (i * 7 + 20) + '%', animationDelay: (i % 4) * 0.5 + 's' }"
      />
    </div>

    <div ref="contentRef" class="relative z-10 mx-auto max-w-2xl text-center">
      <p class="mb-6 font-display text-2xl font-bold text-birthday-gold dark:text-birthday-dark-accent opacity-0 sm:text-3xl" ref="titleRef">
        Doa & Harapan 🙏
      </p>
      <p ref="textRef" class="text-lg leading-relaxed text-gray-700 dark:text-gray-300 opacity-0">
        {{ wishPrayer }}
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ wishPrayer: string }>()
const sectionRef = ref<HTMLElement | null>(null)
const contentRef = ref<HTMLElement | null>(null)
const titleRef = ref<HTMLElement | null>(null)
const textRef = ref<HTMLElement | null>(null)

onMounted(async () => {
  if (import.meta.client && sectionRef.value && titleRef.value && textRef.value) {
    const gsap = (await import('gsap')).default
    const ScrollTrigger = (await import('gsap/ScrollTrigger')).default
    gsap.registerPlugin(ScrollTrigger)

    gsap.fromTo(
      titleRef.value,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        scrollTrigger: { trigger: sectionRef.value, start: 'top 75%', toggleActions: 'play none none none' },
      }
    )
    gsap.fromTo(
      textRef.value,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.2,
        scrollTrigger: { trigger: sectionRef.value, start: 'top 75%', toggleActions: 'play none none none' },
      }
    )
  }
})
</script>
