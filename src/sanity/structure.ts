import type { StructureResolver } from 'sanity/structure';

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Dashboard Koperasi')
    .items([
      S.listItem()
        .title('0. Identitas & Logo Website')
        .id('siteSettings')
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('siteSettings')
            .title('Identitas & Logo Website')
        ),
      S.divider(),
      S.listItem()
        .title('1. Hero & Banner Utama')
        .id('heroSection')
        .child(
          S.document()
            .schemaType('heroSection')
            .documentId('heroSection')
            .title('Hero & Banner Utama')
        ),
      S.listItem()
        .title('2. Visi & Misi')
        .id('aboutSection')
        .child(
          S.document()
            .schemaType('aboutSection')
            .documentId('aboutSection')
            .title('Visi & Misi')
        ),
      S.listItem()
        .title('3. Kegiatan Koperasi')
        .id('activitiesSection')
        .child(
          S.document()
            .schemaType('activitiesSection')
            .documentId('activitiesSection')
            .title('Kegiatan Koperasi')
        ),
      S.divider(),
      S.documentTypeListItem('memberRegistration').title('Pendaftaran Anggota'),
    ]);