# 🎂 Selamat Ulang Tahun — Website Interaktif

Website ucapan ulang tahun yang **interaktif, imersif, dan mobile-first** untuk mengucapkan Selamat Ulang Tahun kepada teman.

## ✨ Fitur

- **Hero** — Animasi particle & confetti, teks "Happy Birthday" + nama, animasi fade/slide
- **Story / Message** — Ucapan personal dengan reveal saat scroll & ikon animasi
- **Photo Gallery** — Masonry/card, swipe di mobile, klik untuk fullscreen modal
- **Special Moment** — Carousel/timeline momen dengan animasi card
- **Wish & Prayer** — Doa/harapan dengan gradient & floating particles
- **Final Surprise** — Confetti, teks "May all your dreams come true", tombol Replay & Share
- **Loading** — Animasi loading sebelum konten tampil
- **Dark / Light mode** — Toggle tema
- **Custom cursor** — Di desktop
- **Share** — WhatsApp & copy link
- **Music** — Tombol play/pause (siap dipasang file audio)

## 🛠 Tech

- **Nuxt 4** + Vue 3
- **Tailwind CSS** — Styling & responsive
- **GSAP** — Scroll-trigger & animasi teks
- **VueUse** — Utilities (opsional)

## 📦 Setup

```bash
npm install
```

Salin `.env.example` ke `.env` dan sesuaikan:

```env
NUXT_PUBLIC_FRIEND_NAME=Nama Teman
```

## 🚀 Menjalankan

```bash
npm run dev
```

Buka `http://localhost:3000`.

## 📝 Kustomisasi

1. **Nama teman** — Ubah `NUXT_PUBLIC_FRIEND_NAME` di `.env` atau di `nuxt.config.ts` → `runtimeConfig.public.friendName`.

2. **Ucapan & doa** — Edit di `composables/useBirthdayData.ts`:
   - `storyMessage` — Teks ucapan di section Story
   - `wishPrayer` — Teks doa/harapan
   - `photos` — Ganti `src` dengan URL foto asli (atau simpan di `public/` dan pakai `/nama-file.jpg`)
   - `specialMoments` — Judul & deskripsi momen spesial

3. **Background music** — Taruh file audio (mis. `birthday.mp3`) di `public/`, lalu di `components/MusicPlayer.vue` tambah elemen `<audio>` dan uncomment logic play/pause.

4. **Build production**

```bash
npm run build
npm run preview
```

---

Dibuat dengan ❤️ untuk hari spesial.
