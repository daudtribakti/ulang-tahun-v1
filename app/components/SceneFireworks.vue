<template>
  <div class="fixed inset-0 z-10 bg-[#050508] safe-area-padding">
    <canvas
      ref="canvasRef"
      class="absolute inset-0 h-full w-full"
      :width="width"
      :height="height"
      style="touch-action: none;"
    />
    <div
      ref="happyRef"
      class="absolute left-1/2 top-1/2 z-20 w-[90vw] max-w-lg -translate-x-1/2 -translate-y-1/2 px-4 text-center opacity-0"
    >
      <p class="font-display text-2xl font-bold text-amber-200 drop-shadow-[0_0_40px_rgba(251,191,36,0.8)] sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
        Happy Birthday
      </p>
      <p class="mt-1 font-display text-lg text-amber-300/95 sm:mt-2 sm:text-xl md:text-2xl lg:text-3xl">
        {{ friendName }}
      </p>
    </div>
    <!-- Teks warna sama kembang api (amber/gold), muncul pas ledakan -->
    <div
      v-for="item in activeWishes"
      :key="item.id"
      class="wish-burst absolute z-20 max-w-[130px] text-center font-display text-xs font-semibold uppercase leading-tight tracking-wider sm:max-w-[180px] sm:text-sm md:max-w-[200px] md:text-base lg:max-w-[240px] lg:text-lg"
      :style="{
        left: item.x + 'px',
        top: item.y + 'px',
        transform: 'translate(-50%, -50%)',
        opacity: wishOpacities[item.id] ?? 0,
        color: '#fcd34d',
        textShadow: '0 0 16px rgba(251,191,36,0.95), 0 0 32px rgba(245,158,11,0.6), 0 0 48px rgba(251,191,36,0.3), 0 2px 4px rgba(0,0,0,0.9)',
      }"
    >
      {{ item.text }}
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  friendName: string
  wishPhrases: string[]
}>()
const emit = defineEmits<{ (e: 'next'): void }>()

const canvasRef = ref<HTMLCanvasElement | null>(null)
const happyRef = ref<HTMLElement | null>(null)
const width = ref(800)
const height = ref(600)
const isMobile = computed(() => width.value < 640)
interface WishItem {
  id: number
  text: string
  x: number
  y: number
}
const activeWishes = ref<WishItem[]>([])
const wishOpacities = ref<Record<number, number>>({})
let wishIdCounter = 0

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  color: string
  size: number
  wind: number
  trail: Array<{ x: number; y: number }>
}

interface Rocket {
  x: number
  y: number
  vy: number
  vx: number
  targetY: number
  /** Hanya roket pertama: akselerasi ke atas (negatif), mulai pelan lalu makin cepat */
  acceleration?: number
  trail: Array<{ x: number; y: number; life: number }>
  color: string
  exploded: boolean
}

let rockets: Rocket[] = []
let particles: Particle[] = []
let animId = 0
let phase = 0
let phaseTime = 0
let happyShown = false
let wishIndex = 0
let done = false
let time = 0
let phase1NextLaunchAt = 0
let phase1LaunchCount = 0
const PHASE1_LAUNCH_INTERVAL = 72
const PHASE1_MAX_ROCKETS = 14
const FIRST_ROCKET_PHASE_DURATION = 320

const BG = '#050508'
const COLORS = ['#fbbf24', '#f59e0b', '#f97316', '#fcd34d', '#fde68a', '#fef08a']

/** Zona tengah = area teks Happy Birthday, jangan ledak di sini */
function pickPositionAvoidingCenter(w: number, h: number): { x: number; targetY: number } {
  const left = Math.random() < 0.5
  const top = Math.random() < 0.5
  const x = left ? w * (0.08 + Math.random() * 0.26) : w * (0.66 + Math.random() * 0.26)
  const targetY = top ? h * (0.14 + Math.random() * 0.12) : h * (0.56 + Math.random() * 0.14)
  return { x, targetY }
}

function createRocket(color: string, avoidCenter = false): Rocket {
  const w = width.value
  const h = height.value
  let x: number
  let targetY: number
  if (avoidCenter) {
    const pos = pickPositionAvoidingCenter(w, h)
    x = pos.x
    targetY = pos.targetY
  } else {
    x = w * (0.08 + Math.random() * 0.84)
    targetY = h * (0.15 + Math.random() * 0.55)
  }
  return {
    x,
    y: h + 5,
    vy: -20 - Math.random() * 3,
    vx: (Math.random() - 0.5) * 0.6,
    targetY,
    trail: [],
    color,
    exploded: false,
  }
}

function showHappy() {
  if (!happyRef.value) return
  import('gsap').then(({ default: gsap }) => {
    gsap.fromTo(happyRef.value, { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.9, ease: 'back.out(1.4)' })
  })
}

function showWishAtExplosion(exX: number, exY: number) {
  if (props.wishPhrases.length === 0) return
  const text = props.wishPhrases[wishIndex % props.wishPhrases.length]
  wishIndex++
  const id = ++wishIdCounter
  activeWishes.value = [{ id, text, x: exX, y: exY }]
  wishOpacities.value = { [id]: 0 }
  import('gsap').then(({ default: gsap }) => {
    gsap.to(wishOpacities.value, {
      [id]: 1,
      duration: 0.3,
      ease: 'power2.out',
    })
  })
}

interface Flash {
  x: number
  y: number
  life: number
  maxLife: number
}
let flashes: Flash[] = []

function explode(rocket: Rocket, isFirst: boolean) {
  rocket.exploded = true
  const mobile = isMobile.value
  const n = mobile
    ? (isFirst ? 100 + Math.floor(Math.random() * 50) : 45 + Math.floor(Math.random() * 30))
    : (isFirst ? 200 + Math.floor(Math.random() * 80) : 80 + Math.floor(Math.random() * 50))
  const speedBase = isFirst ? 9 : 5
  const speedRange = isFirst ? 14 : 8
  const sizeBase = mobile ? (isFirst ? 1.6 : 1.1) : (isFirst ? 2.2 : 1.5)
  const sizeRange = mobile ? (isFirst ? 1.6 : 1.2) : (isFirst ? 2.4 : 1.8)
  for (let i = 0; i < n; i++) {
    const angle = (i / n) * Math.PI * 2 + (Math.random() - 0.5) * (isFirst ? 0.5 : 0.35)
    const speed = speedBase + Math.random() * speedRange
    const vx = Math.cos(angle) * speed
    const vy = Math.sin(angle) * speed
    particles.push({
      x: rocket.x,
      y: rocket.y,
      vx,
      vy,
      life: 1,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: sizeBase + Math.random() * sizeRange,
      wind: (Math.random() - 0.5) * (isFirst ? 0.08 : 0.05),
      trail: [{ x: rocket.x, y: rocket.y }],
    })
  }
  if (isFirst) {
    flashes.push({
      x: rocket.x,
      y: rocket.y,
      life: 1,
      maxLife: 1,
    })
    happyShown = true
    setTimeout(showHappy, 200)
  } else {
    showWishAtExplosion(rocket.x, rocket.y)
  }
}

function hexToRgba(hex: string, a: number): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r},${g},${b},${a})`
}

function drawParticleTrail(
  ctx: CanvasRenderingContext2D,
  p: Particle,
) {
  const len = p.trail.length
  if (len < 2) return
  const x0 = p.trail[0].x
  const y0 = p.trail[0].y
  const x1 = p.x
  const y1 = p.y
  const grad = ctx.createLinearGradient(x0, y0, x1, y1)
  grad.addColorStop(0, hexToRgba(p.color, 0))
  grad.addColorStop(0.25, hexToRgba(p.color, 0.25 * p.life))
  grad.addColorStop(0.6, hexToRgba(p.color, 0.7 * p.life))
  grad.addColorStop(1, hexToRgba(p.color, p.life))
  ctx.strokeStyle = grad
  ctx.lineWidth = p.size * 2.4
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(x0, y0)
  for (let k = 1; k < len; k++) ctx.lineTo(p.trail[k].x, p.trail[k].y)
  ctx.lineTo(p.x, p.y)
  ctx.stroke()
}

function tick(ctx: CanvasRenderingContext2D) {
  const w = width.value
  const h = height.value
  time += 0.016
  const dt = 1 / 60

  ctx.fillStyle = BG
  ctx.fillRect(0, 0, w, h)

  const flashMaxR = isMobile.value ? Math.min(80, w * 0.25) : 180
  const flashMinR = isMobile.value ? 30 : 60
  for (let fi = flashes.length - 1; fi >= 0; fi--) {
    const f = flashes[fi]
    f.life -= 0.08
    if (f.life <= 0) {
      flashes.splice(fi, 1)
      continue
    }
    const r = flashMinR + (1 - f.life) * (flashMaxR - flashMinR)
    const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, r)
    g.addColorStop(0, `rgba(253, 230, 138, ${0.9 * f.life})`)
    g.addColorStop(0.4, `rgba(251, 191, 36, ${0.4 * f.life})`)
    g.addColorStop(0.7, `rgba(245, 158, 11, ${0.15 * f.life})`)
    g.addColorStop(1, 'rgba(251, 191, 36, 0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(f.x, f.y, r, 0, Math.PI * 2)
    ctx.fill()
  }

  const lineW = isMobile.value ? 1.5 : 2
  const dotR = isMobile.value ? 1.6 : 2.2
  for (const rocket of rockets) {
    if (!rocket.exploded) {
      rocket.trail.push({ x: rocket.x, y: rocket.y, life: 1 })
      if (rocket.trail.length > 22) rocket.trail.shift()
      if (rocket.acceleration !== undefined) {
        rocket.vy += rocket.acceleration * dt * 60
        rocket.vx *= 0.998
      } else {
        rocket.vy *= 0.998
        rocket.vx *= 0.998
      }
      rocket.x += rocket.vx * dt * 60
      rocket.y += rocket.vy * dt * 60
      ctx.strokeStyle = rocket.color
      ctx.lineWidth = lineW
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.globalAlpha = 0.95
      ctx.beginPath()
      for (let i = 0; i < rocket.trail.length; i++) {
        const t = rocket.trail[i]
        t.life -= 0.038
        ctx.globalAlpha = t.life
        if (i === 0) ctx.moveTo(t.x, t.y)
        else ctx.lineTo(t.x, t.y)
      }
      ctx.stroke()
      ctx.globalAlpha = 1
      ctx.fillStyle = rocket.color
      ctx.shadowColor = rocket.color
      ctx.shadowBlur = isMobile.value ? 8 : 12
      ctx.beginPath()
      ctx.arc(rocket.x, rocket.y, dotR, 0, Math.PI * 2)
      ctx.fill()
      ctx.shadowBlur = 0
      if (rocket.y < rocket.targetY) explode(rocket, !happyShown)
    }
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i]
    p.trail.push({ x: p.x, y: p.y })
    if (p.trail.length > 12) p.trail.shift()
    p.vx += p.wind * 60 * dt
    p.vy += 0.22 * 60 * dt
    p.x += p.vx * dt * 60
    p.y += p.vy * dt * 60
    p.life -= 0.009
    if (p.life <= 0) {
      particles.splice(i, 1)
      continue
    }
    drawParticleTrail(ctx, p)
    ctx.globalAlpha = p.life
    ctx.fillStyle = p.color
    ctx.shadowColor = p.color
    ctx.shadowBlur = 8
    ctx.beginPath()
    ctx.arc(p.x, p.y, p.size * 0.9, 0, Math.PI * 2)
    ctx.fill()
    ctx.shadowBlur = 0
  }
  ctx.globalAlpha = 1
}

function runSequence() {
  if (done) return
  phaseTime++
  const ctx = canvasRef.value?.getContext('2d')
  if (!ctx) {
    animId = requestAnimationFrame(runSequence)
    return
  }

  if (phase === 0) {
    if (phaseTime === 1) {
      const first = createRocket('#fbbf24')
      first.x = width.value / 2
      first.targetY = height.value * 0.2
      first.vy = -1.6
      first.acceleration = -0.065
      rockets = [first]
    }
    if (phaseTime > FIRST_ROCKET_PHASE_DURATION) {
      phase = 1
      phaseTime = 0
      rockets = []
      phase1NextLaunchAt = 0
      phase1LaunchCount = 0
    }
  } else if (phase === 1) {
    const allExploded = rockets.length === 0 || rockets.every((r) => r.exploded)
    if (
      allExploded &&
      phaseTime >= phase1NextLaunchAt &&
      phase1LaunchCount < PHASE1_MAX_ROCKETS
    ) {
      rockets.push(createRocket(COLORS[Math.floor(Math.random() * COLORS.length)], true))
      phase1NextLaunchAt = phaseTime + PHASE1_LAUNCH_INTERVAL
      phase1LaunchCount++
    }
    if (phaseTime > 1150) {
      done = true
      import('gsap').then(({ default: gsap }) => {
        if (happyRef.value) gsap.to(happyRef.value, { opacity: 0, duration: 0.8 })
      })
      setTimeout(() => emit('next'), 1400)
      animId = requestAnimationFrame(runSequence)
      return
    }
  }

  tick(ctx)
  animId = requestAnimationFrame(runSequence)
}

function setSize() {
  if (!import.meta.client) return
  width.value = window.innerWidth
  height.value = window.innerHeight
}

onMounted(() => {
  if (!import.meta.client || !canvasRef.value) return
  setSize()
  window.addEventListener('resize', setSize)
  window.addEventListener('orientationchange', setSize)
  runSequence()
})

onUnmounted(() => {
  done = true
  cancelAnimationFrame(animId)
  if (import.meta.client) {
    window.removeEventListener('resize', setSize)
    window.removeEventListener('orientationchange', setSize)
  }
})
</script>

<style scoped>
.safe-area-padding {
  padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
  box-sizing: border-box;
}

.wish-burst {
  font-family: 'Cormorant Garamond', Georgia, serif;
  pointer-events: none;
  word-break: break-word;
}

</style>
