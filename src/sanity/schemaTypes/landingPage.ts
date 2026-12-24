import { defineArrayMember, defineField, defineType } from 'sanity';

export const landingPage = defineType({
  name: 'landingPage',
  title: 'Konten Halaman Utama',
  type: 'document',
  fields: [
    // HERO
    defineField({
      name: 'heroBadge',
      title: 'Hero — Label Kecil',
      type: 'string',
      initialValue: 'Koperasi Masjid As-Sholihin',
    }),
    defineField({
      name: 'heroTitle',
      title: 'Hero — Judul Utama',
      type: 'string',
      initialValue: 'Ekonomi umat yang berkah, bebas riba.',
    }),
    defineField({
      name: 'heroSubtitle',
      title: 'Hero — Deskripsi Singkat',
      type: 'text',
      rows: 3,
    }),

    // VISI & MISI
    defineField({
      name: 'vision',
      title: 'Visi & Misi — Teks Visi',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'missions',
      title: 'Visi & Misi — Daftar Misi',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),

    // PRINSIP
    defineField({
      name: 'principles',
      title: 'Prinsip Koperasi',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'title', title: 'Judul Prinsip', type: 'string' }),
            defineField({ name: 'description', title: 'Penjelasan', type: 'text', rows: 2 }),
          ],
        }),
      ],
    }),

    // CARA BERGABUNG
    defineField({
      name: 'membershipSteps',
      title: 'Langkah Cara Bergabung',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'step', title: 'Nomor / Label (mis. 01)', type: 'string' }),
            defineField({ name: 'title', title: 'Judul Langkah', type: 'string' }),
            defineField({ name: 'description', title: 'Deskripsi', type: 'text', rows: 2 }),
          ],
        }),
      ],
    }),

    // KEGIATAN
    defineField({
      name: 'activities',
      title: 'Kegiatan Koperasi',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'title', title: 'Nama Kegiatan', type: 'string' }),
            defineField({ name: 'schedule', title: 'Jadwal / Waktu', type: 'string' }),
            defineField({ name: 'description', title: 'Deskripsi', type: 'text', rows: 2 }),
          ],
        }),
      ],
    }),

    // FOOTER & KONTAK
    defineField({
      name: 'footerName',
      title: 'Footer — Nama Koperasi',
      type: 'string',
    }),
    defineField({
      name: 'footerAddress',
      title: 'Footer — Alamat',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'footerWhatsapp',
      title: 'Footer — Nomor WhatsApp Pengurus',
      type: 'string',
    }),
    defineField({
      name: 'footerTagline',
      title: 'Footer — Tagline Bawah',
      type: 'string',
      initialValue: 'Berbasis akad muamalah terbuka untuk jamaah.',
    }),
  ],
  preview: {
    prepare() {
      return { title: 'Konten Halaman Utama' };
    },
  },
});