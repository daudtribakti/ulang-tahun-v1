<template>
  <div class="fixed inset-0 overflow-hidden bg-[#0a0a0f] font-sans">
    <ClientOnly>
      <template #fallback>
        <div class="flex min-h-screen items-center justify-center">
          <span class="text-xs tracking-widest text-white/40">Loading</span>
        </div>
      </template>

      <Transition name="scene" mode="out-in">
        <SceneGift
          v-if="step === 0"
          key="0"
          :friend-name="friendName"
          @next="goNext"
        />
        <SceneFireworks
          v-else-if="step === 1"
          key="1"
          :friend-name="friendName"
          :wish-phrases="wishPhrases"
          @next="goNext"
        />
        <SceneFinal
          v-else-if="step === 2"
          key="2"
          :friend-name="friendName"
          :final-intro="finalIntro"
          :message="message"
          :final-closing="finalClosing"
          :photos="photos"
          @replay="step = 0"
        />
      </Transition>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import { useBirthdayData } from '../composables/useBirthdayData'

const { friendName, wishPhrases, finalIntro, message, finalClosing, photos } = useBirthdayData()
const step = ref(0)

function goNext() {
  step.value++
}
</script>

<style scoped>
.scene-enter-active,
.scene-leave-active {
  transition: opacity 1s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
.scene-enter-from,
.scene-leave-to {
  opacity: 0;
}
.scene-enter-active {
  transition-delay: 0.05s;
}
</style>
