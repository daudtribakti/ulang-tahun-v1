<template>
  <div class="scene-final fixed inset-0 z-10 flex items-center justify-center overflow-hidden bg-[#050508] px-4 py-8">
    <!-- Kembang api kecil di background -->
    <canvas
      ref="canvasRef"
      class="absolute inset-0 h-full w-full"
      :width="width"
      :height="height"
      aria-hidden="true"
    />

    <!-- Glow halus di belakang konten tengah -->
    <div class="final-glow absolute left-1/2 top-1/2 h-[80vh] w-[min(90vw,520px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/[0.06] blur-3xl" />

    <div class="relative z-10 flex w-full max-w-4xl items-center justify-center">
      <!-- Polaroid kiri -->
      <div v-if="leftPhotos.length" class="polaroid-side absolute left-2 top-1/2 hidden -translate-y-1/2 flex-col gap-4 sm:flex md:left-4">
        <div
          v-for="(photo, i) in leftPhotos"
          :key="photo.id"
          class="polaroid-wrapper"
          :style="{ transform: `rotate(${leftRotations[i]}deg)` }"
        >
          <div class="polaroid polaroid-enter" :style="{ animationDelay: `${0.4 + i * 0.12}s` }">
            <img :src="photo.src" :alt="photo.alt" class="polaroid-img h-32 w-28 object-cover sm:h-40 sm:w-32 md:h-44 md:w-36" />
          </div>
        </div>
      </div>

      <!-- Tengah: card + foto utama + ucapan + nama -->
      <div class="final-card flex max-w-lg flex-col items-center text-center">
        <div class="polaroid polaroid-main polaroid-enter mx-auto mb-6" style="animation-delay: 0.1s">
          <img
            :src="mainPhoto.src"
            :alt="mainPhoto.alt"
            class="polaroid-img h-56 w-48 object-cover sm:h-64 sm:w-52 md:h-72 md:w-60"
          />
        </div>
        <p class="final-intro font-display text-sm uppercase tracking-[0.25em] text-amber-300/90 polaroid-enter sm:text-base" style="animation-delay: 0.35s">
          {{ finalIntro }}
        </p>
        <h1 class="final-name font-display mt-2 text-3xl font-semibold text-amber-100 polaroid-enter sm:text-4xl md:text-5xl" style="animation-delay: 0.5s">
          {{ friendName }}
        </h1>
        <div class="final-message polaroid-enter mt-5 max-h-[20vh] min-h-0 max-w-md overflow-y-auto px-1 sm:max-h-[22vh]" style="animation-delay: 0.65s">
          <p class="font-sans text-sm leading-relaxed text-white/90 sm:text-base">
            {{ message }}
          </p>
        </div>
        <p class="final-closing font-display mt-4 text-sm italic text-amber-200/90 polaroid-enter sm:text-base" style="animation-delay: 0.8s">
          {{ finalClosing }}
        </p>
        <div class="final-actions polaroid-enter mt-8 flex flex-wrap items-center justify-center gap-5 sm:gap-6" style="animation-delay: 1s">
          <button
            type="button"
            class="replay-btn rounded-full border border-amber-400/40 bg-amber-500/10 px-5 py-2.5 font-sans text-xs font-medium tracking-widest text-amber-200/95 transition hover:border-amber-400/60 hover:bg-amber-500/20 focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:ring-offset-2 focus:ring-offset-[#050508]"
            @click="emit('replay')"
          >
            Buka lagi
          </button>
          <ShareButtons :friend-name="friendName" />
        </div>
      </div>

      <!-- Polaroid kanan -->
      <div v-if="rightPhotos.length" class="polaroid-side absolute right-2 top-1/2 hidden -translate-y-1/2 flex-col gap-4 sm:flex md:right-4">
        <div
          v-for="(photo, i) in rightPhotos"
          :key="photo.id"
          class="polaroid-wrapper"
          :style="{ transform: `rotate(${rightRotations[i]}deg)` }"
        >
          <div class="polaroid polaroid-enter" :style="{ animationDelay: `${0.45 + i * 0.12}s` }">
            <img :src="photo.src" :alt="photo.alt" class="polaroid-img h-32 w-28 object-cover sm:h-40 sm:w-32 md:h-44 md:w-36" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { BirthdayPhoto } from '../composables/useBirthdayData'

const props = defineProps<{
  friendName: string
  finalIntro: string
  message: string
  finalClosing: string
  photos: BirthdayPhoto[]
}>()
const emit = defineEmits<{ (e: 'replay'): void }>()

const canvasRef = ref<HTMLCanvasElement | null>(null)
const width = ref(800)
const height = ref(600)

const mainPhoto = computed(() => props.photos[0] || { id: '0', src: 'https://picsum.photos/400/500', alt: 'Foto' })

const leftPhotos = computed(() => {
  if (props.photos.length <= 1) return []
  return props.photos.slice(1, 3)
})

const rightPhotos = computed(() => {
  if (props.photos.length <= 3) return []
  return props.photos.slice(3, 5)
})

const leftRotations = [-8, 6]
const rightRotations = [5, -7]

const BG = '#050508'
const COLORS = ['#fbbf24', '#f59e0b', '#fcd34d', '#fde68a', '#fef08a']

interface MiniParticle {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  color: string
  size: number
  trail: Array<{ x: number; y: number }>
}

let particles: MiniParticle[] = []
let animId = 0
let lastBurst = 0
const burstInterval = 1.4
const firstBurstDelay = 0.3

function hexToRgba(hex: string, a: number): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r},${g},${b},${a})`
}

function addMiniBurst() {
  const w = width.value
  const h = height.value
  const x = w * (0.15 + Math.random() * 0.7)
  const y = h * (0.25 + Math.random() * 0.45)
  const n = 22 + Math.floor(Math.random() * 12)
  for (let i = 0; i < n; i++) {
    const angle = (i / n) * Math.PI * 2 + Math.random() * 0.5
    const speed = 1.2 + Math.random() * 2.2
    const vx = Math.cos(angle) * speed
    const vy = Math.sin(angle) * speed
    particles.push({
      x,
      y,
      vx,
      vy,
      life: 1,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: 0.5 + Math.random() * 0.7,
      trail: [{ x, y }],
    })
  }
}

function tick(ctx: CanvasRenderingContext2D) {
  const w = width.value
  const h = height.value
  const dt = 1 / 60
  const now = Date.now() / 1000
  if (now - lastBurst >= burstInterval) {
    lastBurst = now
    addMiniBurst()
  }

  ctx.fillStyle = BG
  ctx.fillRect(0, 0, w, h)

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i]
    p.trail.push({ x: p.x, y: p.y })
    if (p.trail.length > 8) p.trail.shift()
    p.vy += 0.12 * 60 * dt
    p.vx *= 0.99
    p.x += p.vx * dt * 60
    p.y += p.vy * dt * 60
    p.life -= 0.012
    if (p.life <= 0) {
      particles.splice(i, 1)
      continue
    }
    const len = p.trail.length
    if (len >= 2) {
      const x0 = p.trail[0].x
      const y0 = p.trail[0].y
      const grad = ctx.createLinearGradient(x0, y0, p.x, p.y)
      grad.addColorStop(0, hexToRgba(p.color, 0))
      grad.addColorStop(0.5, hexToRgba(p.color, 0.35 * p.life))
      grad.addColorStop(1, hexToRgba(p.color, 0.75 * p.life))
      ctx.strokeStyle = grad
      ctx.lineWidth = p.size * 1.6
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.beginPath()
      ctx.moveTo(x0, y0)
      for (let k = 1; k < len; k++) ctx.lineTo(p.trail[k].x, p.trail[k].y)
      ctx.lineTo(p.x, p.y)
      ctx.stroke()
    }
    ctx.globalAlpha = p.life * 0.9
    ctx.fillStyle = p.color
    ctx.shadowColor = p.color
    ctx.shadowBlur = 3
    ctx.beginPath()
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
    ctx.fill()
    ctx.shadowBlur = 0
  }
  ctx.globalAlpha = 1
}

function run() {
  const ctx = canvasRef.value?.getContext('2d')
  if (!ctx) return
  tick(ctx)
  animId = requestAnimationFrame(run)
}

onMounted(() => {
  if (!import.meta.client || !canvasRef.value) return
  width.value = window.innerWidth
  height.value = window.innerHeight
  lastBurst = Date.now() / 1000 - (burstInterval - firstBurstDelay)
  setTimeout(() => run(), 100)
})

onUnmounted(() => {
  cancelAnimationFrame(animId)
})
</script>

<style scoped>
.polaroid {
  background: linear-gradient(180deg, #fefefe 0%, #f8f6f3 100%);
  padding: 10px 10px 32px 10px;
  box-shadow:
    0 2px 8px rgba(0, 0, 0, 0.2),
    0 8px 24px rgba(0, 0, 0, 0.25),
    0 0 0 1px rgba(251, 191, 36, 0.08);
  border-radius: 2px;
  transition: transform 0.35s ease, box-shadow 0.35s ease;
}
.polaroid:hover {
  box-shadow:
    0 4px 12px rgba(0, 0, 0, 0.25),
    0 12px 32px rgba(0, 0, 0, 0.3),
    0 0 0 1px rgba(251, 191, 36, 0.12);
}
.polaroid-img {
  display: block;
  border-radius: 1px;
}
.polaroid-main {
  box-shadow:
    0 4px 16px rgba(0, 0, 0, 0.3),
    0 16px 40px rgba(0, 0, 0, 0.35),
    0 0 0 1px rgba(251, 191, 36, 0.06);
}
.polaroid-main:hover {
  box-shadow:
    0 8px 24px rgba(0, 0, 0, 0.35),
    0 24px 56px rgba(0, 0, 0, 0.4),
    0 0 0 1px rgba(251, 191, 36, 0.1);
}

/* Staggered enter */
.polaroid-enter {
  opacity: 0;
  transform: translateY(20px);
  animation: finalEnter 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
}
@keyframes finalEnter {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.polaroid-wrapper {
  display: flex;
}

.final-glow {
  pointer-events: none;
}
.final-name {
  text-shadow: 0 0 24px rgba(251, 191, 36, 0.25), 0 2px 8px rgba(0, 0, 0, 0.3);
}
.final-message {
  scrollbar-width: thin;
  scrollbar-color: rgba(251, 191, 36, 0.4) transparent;
}
.final-message::-webkit-scrollbar {
  width: 6px;
}
.final-message::-webkit-scrollbar-track {
  background: transparent;
}
.final-message::-webkit-scrollbar-thumb {
  background: rgba(251, 191, 36, 0.35);
  border-radius: 3px;
}
</style>
