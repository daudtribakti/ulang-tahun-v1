<template>
  <section
    ref="sectionRef"
    class="relative min-h-[60vh] overflow-hidden bg-birthday-peach/50 dark:bg-birthday-dark-card/50 px-4 py-20"
  >
    <div class="mx-auto max-w-2xl">
      <p
        ref="titleRef"
        class="mb-8 font-display text-3xl font-bold text-birthday-gold dark:text-birthday-dark-accent opacity-0 sm:text-4xl"
      >
        Untuk Kamu 💌
      </p>
      <p
        ref="textRef"
        class="text-lg leading-relaxed text-gray-700 dark:text-gray-300 opacity-0"
      >
        {{ storyMessage }}
      </p>
      <div class="mt-10 flex flex-wrap justify-center gap-4 opacity-0" ref="iconsRef">
        <span class="text-3xl animate-float" style="animation-delay: 0s">❤️</span>
        <span class="text-3xl animate-float" style="animation-delay: 0.2s">⭐</span>
        <span class="text-3xl animate-float" style="animation-delay: 0.4s">🎈</span>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ storyMessage: string }>()
const sectionRef = ref<HTMLElement | null>(null)
const titleRef = ref<HTMLElement | null>(null)
const textRef = ref<HTMLElement | null>(null)
const iconsRef = ref<HTMLElement | null>(null)

onMounted(async () => {
  if (import.meta.client && sectionRef.value && titleRef.value && textRef.value && iconsRef.value) {
    const gsap = (await import('gsap')).default
    const ScrollTrigger = (await import('gsap/ScrollTrigger')).default
    gsap.registerPlugin(ScrollTrigger)

    gsap.fromTo(
      titleRef.value,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.value,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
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
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.value,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      }
    )
    gsap.fromTo(
      iconsRef.value,
      { opacity: 0, scale: 0.8 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        delay: 0.4,
        scrollTrigger: {
          trigger: sectionRef.value,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      }
    )
  }
})
</script>
