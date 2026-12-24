import { defineArrayMember, defineField, defineType } from 'sanity';

export const aboutSection = defineType({
  name: 'aboutSection',
  title: '2. Visi & Misi',
  type: 'document',
  fields: [
    defineField({
      name: 'vision',
      title: 'Teks Visi',
      type: 'text',
      rows: 3,
      description: 'Satu kalimat visi utama koperasi.',
    }),
    defineField({
      name: 'missions',
      title: 'Daftar Misi',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      description: 'Tambahkan poin misi satu per satu. Ideal 3-5 poin.',
    }),
    defineField({
      name: 'image',
      title: 'Gambar Pendukung (Opsional)',
      type: 'image',
      options: { hotspot: true },
      description: 'Rekomendasi: Rasio 4:3 atau 1:1 (minimal 800x600 px), format WebP/JPG, maksimal 300 KB.',
    }),
  ],
  preview: { prepare: () => ({ title: 'Visi & Misi' }) },
});