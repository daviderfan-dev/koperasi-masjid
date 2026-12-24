import type { StructureResolver } from 'sanity/structure';

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Dashboard Koperasi')
    .items([
      S.listItem()
        .title('Konten Halaman Utama')
        .id('landingPage')
        .child(
          S.document()
            .schemaType('landingPage')
            .documentId('landingPage')
            .title('Konten Halaman Utama')
        ),
      S.divider(),
      S.documentTypeListItem('memberRegistration').title('Pendaftaran Anggota'),
    ]);