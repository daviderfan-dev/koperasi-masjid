import { defineField, defineType } from 'sanity';

export const membershipSection = defineType({
  name: 'membershipSection',
  title: 'Cara Bergabung',
  type: 'document',
  fields: [
    defineField({
      name: 'badge',
      title: 'Label Kecil (Badge)',
      type: 'string',
      initialValue: 'Keanggotaan',
    }),
    defineField({
      name: 'title',
      title: 'Judul Utama',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subtitle',
      title: 'Deskripsi Singkat',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'steps',
      title: 'Langkah-Langkah Bergabung',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'stepNumber', title: 'Nomor Urut', type: 'string' }),
            defineField({ name: 'title', title: 'Judul Langkah', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'description', title: 'Penjelasan', type: 'text', rows: 2 }),
          ],
          preview: {
            select: { title: 'title', subtitle: 'stepNumber' },
          },
        },
      ],
    }),
    defineField({
      name: 'ctaText',
      title: 'Teks Tombol Daftar',
      type: 'string',
      initialValue: 'Daftar Sekarang',
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Cara Bergabung' }),
  },
});