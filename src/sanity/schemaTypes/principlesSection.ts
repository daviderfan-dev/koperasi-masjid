import { defineField, defineType } from 'sanity';

export const principlesSection = defineType({
  name: 'principlesSection',
  title: 'Prinsip Koperasi',
  type: 'document',
  fields: [
    defineField({
      name: 'badge',
      title: 'Label Kecil (Badge)',
      type: 'string',
      initialValue: 'Prinsip Kami',
    }),
    defineField({
      name: 'title',
      title: 'Judul Utama',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subtitle',
      title: 'Subjudul / Deskripsi Singkat',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'items',
      title: 'Daftar Prinsip Koperasi',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'title', title: 'Judul Prinsip', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'description', title: 'Penjelasan', type: 'text', rows: 3 }),
            defineField({ name: 'icon', title: 'Nama Ikon (Lucide, opsional)', type: 'string' }),
          ],
          preview: {
            select: { title: 'title', subtitle: 'description' },
          },
        },
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Prinsip Koperasi' }),
  },
});