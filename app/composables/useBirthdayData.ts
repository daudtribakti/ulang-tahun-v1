export interface BirthdayPhoto {
  id: string
  src: string
  alt: string
  caption?: string
}

export function useBirthdayData() {
  const config = useRuntimeConfig()
  const friendName = config.public.friendName as string

  /** Ucapan yang muncul saat kembang api meledak (satu per ledakan) */
  const wishPhrases = [
    'Wish you all the best',
    'God bless you',
    'Stay happy & healthy',
    'May your dreams come true',
    'Semoga penuh berkah',
    'Happy life ahead',
    'Stay amazing',
    'You deserve the world',
    'So proud of you',
    'Semoga sukses selalu',
    'Tetap jadi orang baik',
    'Best friend ever',
    'Tetap rendah hati',
    'Semoga panjang umur',
    'Health & happiness',
    'Dream big',
    'You are loved',
    'Terus semangat',
    'Best day ever',
    'Blessings always',
    'Hari ini spesial untukmu',
    'Thank you for being you',
  ]

  /** Kalimat pembuka di halaman akhir (sebelum nama) */
  const finalIntro = 'Special for you on your day —'

  /** Ucapan ulang tahun di layar akhir (tengah) */
  const message = `Selamat ulang tahun! Terima kasih sudah menjadi bagian dari ceritaku. Semoga tahun ini penuh kebahagiaan, kesehatan, dan semua impianmu terwujud. Semoga selalu diberi kelancaran rezeki dan dijauhkan dari segala musibah.`

  /** Kutipan ayat Alkitab di akhir (penutup) */
  const finalClosing = 'TUHAN memberkati engkau dan melindungi engkau; TUHAN menyinari engkau dengan wajah-Nya dan memberi engkau kasih karunia. — Bilangan 6:24-25'

  /** Foto dari folder public/photos — taruh file 1.jpg, 2.jpg, ... di sana */
  const photos: BirthdayPhoto[] = [
    { id: '1', src: '/photos/1.jpg', alt: 'Momen 1' },
    { id: '2', src: '/photos/2.jpg', alt: 'Momen 2' },
    { id: '3', src: '/photos/3.jpg', alt: 'Momen 3' },
    { id: '4', src: '/photos/4.jpg', alt: 'Momen 4' },
    { id: '5', src: '/photos/5.jpg', alt: 'Momen 5' },
  ]

  return {
    friendName,
    wishPhrases,
    finalIntro,
    message,
    finalClosing,
    photos,
  }
}
