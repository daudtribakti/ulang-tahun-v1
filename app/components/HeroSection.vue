<template>
  <section
    ref="sectionRef"
    class="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-gradient-birthday dark:bg-gradient-birthday-dark px-4 py-16"
  >
    <!-- Particles / floating lights -->
    <div class="pointer-events-none absolute inset-0">
      <div
        v-for="i in 30"
        :key="i"
        class="absolute rounded-full bg-birthday-gold/30 dark:bg-birthday-dark-accent/20 animate-float"
        :style="particleStyle(i)"
      />
    </div>

    <!-- Soft confetti dots -->
    <div class="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        v-for="j in 20"
        :key="'c' + j"
        class="absolute h-2 w-2 rounded-full opacity-60"
        :class="confettiColor(j)"
        :style="confettiStyle(j)"
      />
    </div>

    <div ref="contentRef" class="relative z-10 text-center">
      <p
        ref="greetingRef"
        class="font-display text-4xl font-bold tracking-wide text-birthday-gold dark:text-birthday-dark-accent sm:text-5xl md:text-6xl opacity-0"
      >
        Happy Birthday 🎉
      </p>
      <p
        ref="nameRef"
        class="mt-4 font-display text-3xl font-semibold text-gray-700 dark:text-gray-200 sm:text-4xl md:text-5xl opacity-0"
      >
        {{ friendName }}
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ friendName: string }>()
const sectionRef = ref<HTMLElement | null>(null)
const contentRef = ref<HTMLElement | null>(null)
const greetingRef = ref<HTMLElement | null>(null)
const nameRef = ref<HTMLElement | null>(null)

function particleStyle(i: number) {
  const size = 4 + (i % 8)
  const left = (i * 7 + 13) % 100
  const top = (i * 11 + 17) % 100
  const delay = (i % 6) * 0.5
  return {
    width: `${size}px`,
    height: `${size}px`,
    left: `${left}%`,
    top: `${top}%`,
    animationDelay: `${delay}s`,
  }
}

const confettiColors = [
  'bg-birthday-rose',
  'bg-birthday-peach',
  'bg-birthday-lavender',
  'bg-birthday-mint',
  'bg-birthday-gold',
  'bg-birthday-sky',
]

function confettiColor(j: number) {
  return confettiColors[j % confettiColors.length]
}

function confettiStyle(j: number) {
  const left = (j * 19 + 7) % 100
  const top = (j * 23 + 11) % 100
  const delay = (j % 5) * 0.3
  return {
    left: `${left}%`,
    top: `${top}%`,
    animation: `float ${4 + (j % 4)}s ease-in-out ${delay}s infinite`,
  }
}

onMounted(async () => {
  if (import.meta.client && greetingRef.value && nameRef.value) {
    const gsap = (await import('gsap')).default
    gsap.to(greetingRef.value, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',
      delay: 0.3,
    })
    gsap.to(nameRef.value, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',
      delay: 0.8,
    })
  }
})
</script>
