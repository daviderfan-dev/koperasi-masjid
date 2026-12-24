import { defineField, defineType } from 'sanity';

export const managementSection = defineType({
  name: 'managementSection',
  title: 'Pengurus & Pengawas',
  type: 'document',
  fields: [
    defineField({
      name: 'badge',
      title: 'Label Kecil (Badge)',
      type: 'string',
      initialValue: 'Struktur Organisasi',
    }),
    defineField({
      name: 'title',
      title: 'Judul Utama',
      type: 'string',
      initialValue: 'Pengurus & Pengawas',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subtitle',
      title: 'Subjudul / Periode Kepengurusan',
      type: 'string',
      description: 'Contoh: Periode 2026 - 2030',
    }),
    defineField({
      name: 'pengurus',
      title: 'Daftar Pengurus',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'name', title: 'Nama Lengkap', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'role', title: 'Jabatan', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'photo', title: 'Foto (Opsional)', type: 'image', options: { hotspot: true } }),
            defineField({ name: 'period', title: 'Periode (Opsional)', type: 'string' }),
          ],
          preview: {
            select: { title: 'name', subtitle: 'role', media: 'photo' },
          },
        },
      ],
    }),
    defineField({
      name: 'pengawas',
      title: 'Daftar Pengawas',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'name', title: 'Nama Lengkap', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'role', title: 'Jabatan', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'photo', title: 'Foto (Opsional)', type: 'image', options: { hotspot: true } }),
            defineField({ name: 'period', title: 'Periode (Opsional)', type: 'string' }),
          ],
          preview: {
            select: { title: 'name', subtitle: 'role', media: 'photo' },
          },
        },
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Pengurus & Pengawas' }),
  },
});