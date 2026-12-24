import { defineField, defineType } from 'sanity';

export const memberRegistration = defineType({
  name: 'memberRegistration',
  title: 'Pendaftaran Anggota',
  type: 'document',
  fields: [
    defineField({
      name: 'fullName',
      title: 'Nama Lengkap',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'whatsapp',
      title: 'Nomor WhatsApp',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'serviceInterest',
      title: 'Layanan Diminati',
      type: 'string',
    }),
    defineField({
      name: 'status',
      title: 'Status Verifikasi',
      type: 'string',
      options: {
        list: [
          { title: 'Baru', value: 'new' },
          { title: 'Dihubungi', value: 'contacted' },
          { title: 'Disetujui', value: 'approved' },
        ],
        layout: 'radio',
      },
      initialValue: 'new',
    }),
    defineField({
      name: 'idempotencyKey',
      title: 'Idempotency Key',
      type: 'string',
      readOnly: true,
    }),
    defineField({
      name: 'submittedAt',
      title: 'Waktu Daftar',
      type: 'datetime',
      readOnly: true,
    }),
  ],
  preview: {
    select: {
      title: 'fullName',
      subtitle: 'serviceInterest',
    },
  },
});