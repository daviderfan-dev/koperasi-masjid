import { defineField, defineType } from 'sanity';

export const heroSection = defineType({
  name: 'heroSection',
  title: '1. Hero & Banner Utama',
  type: 'document',
  fields: [
    defineField({
      name: 'badge',
      title: 'Label Kecil (Atas Judul)',
      type: 'string',
      description: 'Teks singkat di atas judul utama. Maksimal 4-5 kata.',
      initialValue: 'Koperasi Masjid As-Sholihin',
    }),
    defineField({
      name: 'title',
      title: 'Judul Utama',
      type: 'string',
      description: 'Kalimat utama yang paling menonjol di halaman depan. Ideal 5-8 kata agar tidak memotong tinggi layar.',
      initialValue: 'Ekonomi umat yang berkah, bebas riba.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subtitle',
      title: 'Deskripsi Singkat',
      type: 'text',
      rows: 3,
      description: 'Penjelasan ringkas di bawah judul utama. Maksimal 2 kalimat.',
    }),
    defineField({
      name: 'backgroundImage',
      title: 'Upload Gambar Background (Opsional)',
      type: 'image',
      options: { hotspot: true },
      description: 'Rekomendasi: Landscape 1920x1080 px (rasio 16:9), format WebP atau JPG, ukuran maksimal 500 KB agar loading cepat. Hindari teks di dalam gambar.',
    }),
    defineField({
      name: 'backgroundImageUrl',
      title: 'Atau URL Gambar Eksternal',
      type: 'url',
      description: 'Tempel link gambar langsung (mis. https://.../hero.webp). Jika diisi, ini akan memprioritaskan gambar eksternal dibanding upload.',
    }),
    defineField({
      name: 'overlayOpacity',
      title: 'Kepekatan Overlay Hijau Tema (0 - 100)',
      type: 'number',
      description: 'Semakin besar angkanya, semakin pekat lapisan hijau di atas gambar agar teks & CTA tetap terbaca jelas. Default aman: 75.',
      initialValue: 75,
      validation: (Rule) => Rule.min(0).max(100),
    }),
    defineField({
      name: 'primaryCtaText',
      title: 'Teks Tombol Utama (CTA)',
      type: 'string',
      initialValue: 'Daftar Sekarang',
    }),
    defineField({
      name: 'secondaryCtaText',
      title: 'Teks Tombol Kedua',
      type: 'string',
      initialValue: 'Pelajari Akad',
    }),
  ],
  preview: {
    prepare() {
      return { title: 'Hero & Banner Utama' };
    },
  },
});