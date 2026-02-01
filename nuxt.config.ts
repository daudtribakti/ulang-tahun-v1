export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss'],
  app: {
    head: {
      title: 'A note for you',
      meta: [
        { name: 'description', content: 'A personal note' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600&display=swap' },
      ],
    },
  },
  runtimeConfig: {
    public: {
      /** Nama orang yang ulang tahun — set di .env: NUXT_PUBLIC_FRIEND_NAME="Nama" */
      friendName: process.env.NUXT_PUBLIC_FRIEND_NAME || 'Nama Teman',
    },
  },
})
