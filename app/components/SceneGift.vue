<template>
  <div
    class="gift-scene fixed inset-0 z-10 flex flex-col items-center justify-center bg-[#0c0c0c] px-4 py-8"
    @click="!opening && openGift()"
  >
    <div class="flex flex-col items-center gap-2 text-center mb-10 sm:mb-12">
      <p class="font-display text-lg text-amber-200/90 sm:text-xl">
        Untuk {{ friendName }}
      </p>
      <p class="font-sans text-xs uppercase tracking-[0.2em] text-white/50 sm:text-sm">
        Tap the gift to open
      </p>
    </div>
    <button
      type="button"
      class="group flex flex-col items-center gap-3 focus:outline-none"
      :class="{ 'pointer-events-none': opening }"
      @click.stop="openGift()"
    >
      <div class="gift-wrapper">
        <div
          ref="boxRef"
          class="gift-box relative flex h-36 w-36 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-600 to-amber-800 shadow-2xl transition-shadow duration-300 sm:h-44 sm:w-44"
        >
          <!-- Inner glow (muncul saat kado terbuka) -->
          <div
            ref="glowRef"
            class="inner-glow absolute inset-0 rounded-2xl opacity-0"
          />
          <span ref="emojiRef" class="text-6xl sm:text-7xl transition-transform duration-200">🎁</span>
          <!-- Tutup kado dengan origin di bawah agar bisa flip -->
          <div
            ref="lidRef"
            class="lid absolute left-1/2 top-0 h-8 w-[115%] -translate-x-1/2 -translate-y-full rounded-t-2xl bg-gradient-to-b from-amber-800 to-amber-700 shadow-lg origin-bottom"
            style="transform: translateX(-50%) translateY(-100%)"
          />
          <!-- Pita dekoratif -->
          <div class="ribbon-v absolute left-1/2 top-2 bottom-2 w-1 -translate-x-1/2 rounded-full bg-amber-500/80" />
          <div class="ribbon-h absolute left-2 right-2 top-1/2 h-1 -translate-y-1/2 rounded-full bg-amber-500/80" />
        </div>
      </div>
    </button>
    <!-- Flash ring saat buka -->
    <div ref="flashRef" class="flash-ring pointer-events-none absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-amber-400/0" />
    <div ref="confettiRef" class="pointer-events-none absolute inset-0 overflow-hidden" />
  </div>
</template>

<script setup lang="ts">
defineProps<{ friendName: string }>()
const emit = defineEmits<{ (e: 'next'): void }>()
const boxRef = ref<HTMLElement | null>(null)
const lidRef = ref<HTMLElement | null>(null)
const glowRef = ref<HTMLElement | null>(null)
const emojiRef = ref<HTMLElement | null>(null)
const flashRef = ref<HTMLElement | null>(null)
const confettiRef = ref<HTMLElement | null>(null)
const opening = ref(false)

const CONFETTI_COLORS = ['#f59e0b', '#fbbf24', '#fcd34d', '#fef3c7', '#fff', '#f97316', '#facc15']
const SHAPES = ['circle', 'square', 'rect'] as const

function burstConfetti() {
  if (!import.meta.client || !confettiRef.value) return

  for (let i = 0; i < 80; i++) {
    const angle = (i / 80) * 360 + Math.random() * 40
    const dist = 80 + Math.random() * 180
    const rad = (angle * Math.PI) / 180
    const tx = Math.cos(rad) * dist * (0.8 + Math.random() * 0.4)
    const ty = Math.sin(rad) * dist * (0.8 + Math.random() * 0.4)
    const el = document.createElement('div')
    const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)]
    const size = 4 + Math.random() * 8
    const rot = Math.random() * 720 - 360
    el.className = 'absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2'
    el.style.background = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)]
    el.style.width = shape === 'rect' ? `${size * 0.6}px` : `${size}px`
    el.style.height = shape === 'rect' ? `${size * 1.4}px` : `${size}px`
    el.style.borderRadius = shape === 'circle' ? '50%' : '2px'
    confettiRef.value.appendChild(el)
    el.animate(
      [
        { transform: `translate(-50%,-50%) scale(1) rotate(0deg)`, opacity: 1 },
        {
          transform: `translate(-50%,-50%) translate(${tx}px, ${ty}px) scale(0.3) rotate(${rot}deg)`,
          opacity: 0.6,
        },
      ],
      {
        duration: 900 + Math.random() * 500,
        delay: 80 + Math.random() * 200,
        fill: 'forwards',
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      }
    )
    setTimeout(() => el.remove(), 1600)
  }
}

async function openGift() {
  if (opening.value) return
  opening.value = true

  if (!import.meta.client || !lidRef.value || !boxRef.value) {
    setTimeout(() => emit('next'), 1800)
    return
  }

  const gsap = (await import('gsap')).default

  // 1. Flash ring (expand & fade)
  if (flashRef.value) {
    gsap.fromTo(
      flashRef.value,
      { scale: 0.3, opacity: 1, borderColor: 'rgba(251, 191, 36, 0.8)' },
      { scale: 2.5, opacity: 0, duration: 0.6, ease: 'power2.out' }
    )
  }

  // 2. Anticipation: box sedikit ditekan
  gsap.to(boxRef.value, {
    scale: 0.92,
    duration: 0.08,
    ease: 'power2.in',
  })

  // 3. Tutup kado: flip 3D seperti buka tutup kotak
  gsap.to(lidRef.value, {
    rotateX: -110,
    y: -24,
    xPercent: -50,
    opacity: 0.35,
    duration: 0.52,
    ease: 'power2.inOut',
  })

  // 4. Box pop dengan elastic + confetti dimulai
  gsap.to(boxRef.value, {
    scale: 1.15,
    duration: 0.45,
    delay: 0.08,
    ease: 'back.out(1.4)',
  })
  gsap.to(boxRef.value, {
    scale: 1,
    duration: 0.35,
    delay: 0.53,
    ease: 'power2.out',
  })

  // 5. Inner glow (cahaya dari dalam kado)
  if (glowRef.value) {
    gsap.to(glowRef.value, {
      opacity: 0.5,
      duration: 0.4,
      delay: 0.25,
      ease: 'power2.out',
    })
    gsap.to(glowRef.value, {
      opacity: 0,
      duration: 0.5,
      delay: 0.9,
    })
  }

  // 6. Emoji sedikit bounce
  if (emojiRef.value) {
    gsap.fromTo(
      emojiRef.value,
      { scale: 1 },
      { scale: 1.2, duration: 0.2, delay: 0.2, yoyo: true, repeat: 1, ease: 'power2.inOut' }
    )
  }

  // 7. Confetti tepat saat box “pop”
  setTimeout(() => burstConfetti(), 120)

  setTimeout(() => emit('next'), 2400)
}
</script>

<style scoped>
.gift-wrapper {
  perspective: 1000px;
}
.gift-box {
  transform-style: preserve-3d;
}
.lid {
  transform-style: preserve-3d;
  backface-visibility: hidden;
  transform-origin: 50% 100%;
}
.inner-glow {
  background: radial-gradient(
    circle at center,
    rgba(254, 243, 199, 0.7) 0%,
    rgba(251, 191, 36, 0.3) 40%,
    transparent 70%
  );
  pointer-events: none;
}
.flash-ring {
  pointer-events: none;
}
</style>
