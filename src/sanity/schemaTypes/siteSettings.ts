import { defineField, defineType } from 'sanity';

export const siteSettings = defineType({
  name: 'siteSettings',
  title: '0. Identitas & Logo Website',
  type: 'document',
  fields: [
    defineField({
      name: 'siteName',
      title: 'Nama Koperasi',
      type: 'string',
      description: 'Tampil di sebelah logo (Header/Footer) dan judul tab browser.',
      initialValue: 'Koperasi Masjid As-Sholihin',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'logo',
      title: 'Logo Utama (Header & Footer)',
      type: 'image',
      options: { hotspot: true },
      description: 'Rekomendasi: PNG transparan, SVG, atau WebP. Rasio 1:1 (512×512 px) atau horizontal, ukuran maksimal 200 KB.',
    }),
    defineField({
      name: 'logoUrl',
      title: 'Atau URL Logo Eksternal (Opsional)',
      type: 'url',
      description: 'Jika logo disimpan di luar (mis. Cloudinary), tempel link langsung di sini. Diprioritaskan di atas file upload.',
    }),
  ],
  preview: {
    prepare() {
      return { title: 'Identitas & Logo Website' };
    },
  },
});