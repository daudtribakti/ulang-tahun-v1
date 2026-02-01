<template>
  <section
    ref="sectionRef"
    class="relative overflow-hidden bg-birthday-lavender/40 dark:bg-birthday-dark-card/60 px-4 py-20"
  >
    <p class="mb-12 text-center font-display text-3xl font-bold text-birthday-gold dark:text-birthday-dark-accent sm:text-4xl">
      Momen Spesial 🌟
    </p>

    <div class="mx-auto max-w-4xl">
      <div ref="cardsWrapperRef" class="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 scroll-smooth md:snap-none md:grid md:grid-cols-2 md:overflow-visible">
        <div
          v-for="(moment, index) in specialMoments"
          :key="moment.id"
          :data-moment-index="index"
          class="moment-card min-w-[280px] snap-center rounded-2xl bg-white/80 dark:bg-birthday-dark-bg/80 p-6 shadow-lg transition hover:shadow-xl dark:shadow-none dark:border dark:border-birthday-dark-accent/20 md:min-w-0 opacity-0"
        >
          <p class="mb-2 text-4xl">{{ moment.emoji }}</p>
          <h3 class="font-display text-xl font-semibold text-birthday-gold dark:text-birthday-dark-accent">
            {{ moment.title }}
          </h3>
          <p class="mt-2 text-gray-600 dark:text-gray-400">
            {{ moment.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { SpecialMoment } from '../composables/useBirthdayData'

const props = defineProps<{ specialMoments: SpecialMoment[] }>()
const sectionRef = ref<HTMLElement | null>(null)
const cardsWrapperRef = ref<HTMLElement | null>(null)

onMounted(async () => {
  if (import.meta.client && sectionRef.value && cardsWrapperRef.value) {
    const cards = cardsWrapperRef.value.querySelectorAll('.moment-card')
    const gsap = (await import('gsap')).default
    const ScrollTrigger = (await import('gsap/ScrollTrigger')).default
    gsap.registerPlugin(ScrollTrigger)
    cards.forEach((el, i) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: i * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )
    })
  }
})
</script>
