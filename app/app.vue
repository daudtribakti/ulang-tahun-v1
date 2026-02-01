<template>
  <div class="cursor-wrapper" :class="{ 'cursor-custom': isDesktop }">
    <div v-if="isDesktop" ref="cursorRef" class="custom-cursor" aria-hidden="true" />
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
import { useTheme } from './composables/useTheme'

const { init: initTheme } = useTheme()
const cursorRef = ref<HTMLElement | null>(null)
const isDesktop = ref(false)

let rafId = 0
let onMouseMove: ((e: MouseEvent) => void) | null = null

onMounted(() => {
  initTheme()
  isDesktop.value = typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches
  nextTick(() => {
    if (!isDesktop.value || !cursorRef.value) return
    const cursor = cursorRef.value
    let mouseX = 0
    let mouseY = 0
    let cursorX = 0
    let cursorY = 0
    onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }
    const animate = () => {
      cursorX += (mouseX - cursorX) * 0.15
      cursorY += (mouseY - cursorY) * 0.15
      cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`
      rafId = requestAnimationFrame(animate)
    }
    document.addEventListener('mousemove', onMouseMove)
    rafId = requestAnimationFrame(animate)
  })
})

onUnmounted(() => {
  if (onMouseMove) document.removeEventListener('mousemove', onMouseMove)
  cancelAnimationFrame(rafId)
})
</script>

<style>
.cursor-wrapper.cursor-custom * {
  cursor: none;
}

@media (pointer: coarse) {
  .cursor-wrapper.cursor-custom * {
    cursor: auto;
  }
}

.custom-cursor {
  position: fixed;
  top: 0;
  left: 0;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: rgba(212, 165, 116, 0.5);
  pointer-events: none;
  z-index: 9999;
  transform: translate(-50%, -50%);
  mix-blend-mode: difference;
  transition: transform 0.1s ease-out;
}

.dark .custom-cursor {
  background: rgba(232, 213, 183, 0.5);
}

html,
body {
  overflow: hidden;
  height: 100%;
}
</style>
