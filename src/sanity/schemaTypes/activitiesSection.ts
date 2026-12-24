import { defineArrayMember, defineField, defineType } from 'sanity';

export const activitiesSection = defineType({
  name: 'activitiesSection',
  title: '5. Kegiatan Koperasi',
  type: 'document',
  fields: [
    defineField({
      name: 'sectionTitle',
      title: 'Judul Bagian',
      type: 'string',
      initialValue: 'Kegiatan & Program',
    }),
    defineField({
      name: 'items',
      title: 'Daftar Kegiatan',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'title', title: 'Nama Kegiatan', type: 'string' }),
            defineField({ name: 'schedule', title: 'Jadwal / Waktu', type: 'string', description: 'Contoh: Setiap Ahad, 08.00 WIB' }),
            defineField({ name: 'description', title: 'Deskripsi Singkat', type: 'text', rows: 2 }),
            defineField({
              name: 'image',
              title: 'Foto Kegiatan',
              type: 'image',
              options: { hotspot: true },
              description: 'Rekomendasi: Rasio 16:9 atau 4:3 (1200x675 px), WebP/JPG, maksimal 400 KB.',
            }),
          ],
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Kegiatan Koperasi' }) },
});