<template>
  <Transition name="loader">
    <div
      v-if="!done"
      class="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-birthday-cream dark:bg-birthday-dark-bg font-sans"
    >
      <div class="relative">
        <div class="h-20 w-20 rounded-full border-4 border-birthday-gold border-t-transparent animate-spin" />
        <span class="absolute inset-0 flex items-center justify-center text-3xl">🎂</span>
      </div>
      <p class="font-display text-2xl text-birthday-gold dark:text-birthday-dark-accent animate-pulse">
        Loading...
      </p>
      <p class="text-sm text-gray-500 dark:text-gray-400">Siapkan kejutan 🎁</p>
    </div>
  </Transition>
</template>

<script setup lang="ts">
const emit = defineEmits<{ (e: 'done'): void }>()
const done = ref(false)

onMounted(() => {
  if (!import.meta.client) return
  const timer = setTimeout(() => {
    done.value = true
    emit('done')
  }, 1500)
  onUnmounted(() => clearTimeout(timer))
})
</script>

<style scoped>
.loader-enter-active,
.loader-leave-active {
  transition: opacity 0.6s ease;
}
.loader-enter-from,
.loader-leave-to {
  opacity: 0;
}
</style>
