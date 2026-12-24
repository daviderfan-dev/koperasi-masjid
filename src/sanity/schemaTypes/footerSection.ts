import { defineField, defineType } from 'sanity';

export const footerSection = defineType({
  name: 'footerSection',
  title: 'Footer & Kontak',
  type: 'document',
  fields: [
    defineField({
      name: 'description',
      title: 'Deskripsi Singkat di Footer',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'address',
      title: 'Alamat Lengkap',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'whatsapp',
      title: 'Nomor WhatsApp / Telepon',
      type: 'string',
      description: 'Contoh: 0812-3456-7890',
    }),
    defineField({
      name: 'email',
      title: 'Email Resmi',
      type: 'string',
    }),
    defineField({
      name: 'operationalHours',
      title: 'Jam Operasional',
      type: 'string',
      description: 'Contoh: Senin - Jumat, 08.00 - 16.00 WIB',
    }),
    defineField({
      name: 'socialLinks',
      title: 'Tautan Media Sosial',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'platform', title: 'Nama Platform', type: 'string' }),
            defineField({ name: 'url', title: 'Link URL', type: 'url' }),
          ],
          preview: {
            select: { title: 'platform', subtitle: 'url' },
          },
        },
      ],
    }),
    defineField({
      name: 'copyrightText',
      title: 'Teks Copyright',
      type: 'string',
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Footer & Kontak' }),
  },
});