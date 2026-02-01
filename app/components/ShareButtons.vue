<template>
  <div class="flex items-center gap-6">
    <a
      :href="whatsappUrl"
      target="_blank"
      rel="noopener noreferrer"
      class="font-sans text-xs tracking-widest text-note-muted transition hover:text-note-accent focus:outline-none"
      aria-label="Share on WhatsApp"
    >
      WhatsApp
    </a>
    <button
      type="button"
      class="font-sans text-xs tracking-widest text-note-muted transition hover:text-note-accent focus:outline-none"
      aria-label="Copy link"
      @click="copyLink"
    >
      {{ copied ? 'Copied' : 'Copy link' }}
    </button>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ friendName: string }>()
const copied = ref(false)

const shareText = computed(() => `A note for ${props.friendName}`)

const whatsappUrl = computed(() => {
  const url = import.meta.client ? window.location.href : ''
  return `https://wa.me/?text=${encodeURIComponent(shareText.value + ' ' + url)}`
})

function copyLink() {
  if (import.meta.client && navigator.clipboard) {
    navigator.clipboard.writeText(window.location.href)
    copied.value = true
    setTimeout(() => { copied.value = false }, 2000)
  }
}
</script>
