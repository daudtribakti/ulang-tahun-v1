<template>
  <section
    ref="sectionRef"
    class="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-birthday-cream to-birthday-peach dark:from-birthday-dark-bg dark:to-birthday-dark-card px-4 py-20"
  >
    <!-- Confetti / fireworks area -->
    <div ref="confettiRef" class="pointer-events-none absolute inset-0 overflow-hidden" />

    <div ref="contentRef" class="relative z-10 text-center">
      <p
        ref="wishRef"
        class="font-display text-3xl font-bold text-birthday-gold dark:text-birthday-dark-accent opacity-0 sm:text-4xl md:text-5xl"
      >
        May all your dreams come true ✨
      </p>
      <button
        ref="btnRef"
        type="button"
        class="mt-10 rounded-2xl bg-birthday-gold px-8 py-4 font-display text-xl font-semibold text-white shadow-lg transition hover:scale-105 hover:shadow-xl active:scale-95 dark:bg-birthday-dark-accent dark:text-birthday-dark-bg opacity-0"
        @click="replay"
      >
        Replay Moment 🎁
      </button>
    </div>

    <div class="mt-12">
      <ShareButtons :friend-name="friendName" />
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ friendName: string }>()
const sectionRef = ref<HTMLElement | null>(null)
const contentRef = ref<HTMLElement | null>(null)
const wishRef = ref<HTMLElement | null>(null)
const btnRef = ref<HTMLElement | null>(null)
const confettiRef = ref<HTMLElement | null>(null)

const emit = defineEmits<{ (e: 'replay'): void }>()

function replay() {
  emit('replay')
  if (import.meta.client) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

function createConfetti() {
  if (!import.meta.client || !confettiRef.value) return
  const colors = ['#D4A574', '#FFE4D6', '#E8E0F0', '#F8D7DA', '#D4EDDA', '#D6EAF8']
  for (let i = 0; i < 60; i++) {
    const el = document.createElement('div')
    el.className = 'absolute h-2 w-2 rounded-full'
    el.style.left = Math.random() * 100 + '%'
    el.style.top = Math.random() * 100 + '%'
    el.style.background = colors[Math.floor(Math.random() * colors.length)]
    const tx = (Math.random() - 0.5) * 200
    const ty = (Math.random() - 0.5) * 200
    el.animate(
      [
        { transform: 'translate(0,0) scale(1)', opacity: 1 },
        { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 },
      ],
      { duration: 2000 + Math.random() * 1000, delay: Math.random() * 500, fill: 'forwards' }
    )
    confettiRef.value.appendChild(el)
    setTimeout(() => el.remove(), 3500)
  }
}

onMounted(async () => {
  if (import.meta.client && sectionRef.value && wishRef.value && btnRef.value) {
    const gsap = (await import('gsap')).default
    const ScrollTrigger = (await import('gsap/ScrollTrigger')).default
    gsap.registerPlugin(ScrollTrigger)

    ScrollTrigger.create({
      trigger: sectionRef.value,
      start: 'top 70%',
      onEnter: () => {
        gsap.to(wishRef.value, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' })
        gsap.to(btnRef.value, { opacity: 1, y: 0, duration: 0.6, delay: 0.4 })
        createConfetti()
      },
    })
  }
})
</script>
