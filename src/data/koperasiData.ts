import type { FaqItem, Item } from "@/types/koperasi";

// Ubah ke true HANYA jika koperasi resmi syariah (akad + Dewan Pengawas Syariah).
export const SYARIAH = true; // klaim syariah di bawah WAJIB diverifikasi pengurus/DPS sebelum tayang

export const info = {
  nama: "Koperasi Masjid As-Sholihin",
  whatsapp: "62851122311", // format 628xxxxxxxxxx
  alamat: "Kantor pengurus, Masjid As-Sholihin",
  jam: "Setelah salat Zuhur dan Asar",
};

export const menu = [
  ["Layanan", "#layanan"],
  ["Tentang", "#tentang"],
  ["Kegiatan", "#kegiatan"],
  ["Tanya jawab", "#faq"],
];

export const visi =
  "Menjadi Koperasi yang mampu membangun serta meningkatkan perekonomian dan kesejahteraan anggota berlandaskan Jatidiri Koperasi";

export const misi = [
  "Menghimpun dan menjadikan sumber daya dan potensi anggota sebagai modal utama koperasi",
  "Memberikan pelayanan yang maksimal kepada anggota",
];

const akad = (a: string) => (SYARIAH ? `Akad ${a}` : undefined);

export const layanan: Item[] = [
  { judul: "Simpanan Anggota", isi: "Tabungan harian dan dana darurat keluarga.", label: akad("Wadiah") },
  { judul: "Simpanan Berjangka", isi: "Simpanan untuk jangka waktu yang disepakati.", label: akad("Mudharabah") },
  { judul: "Pembiayaan Usaha & Kebutuhan", isi: "Dukungan untuk usaha kecil dan kebutuhan keluarga.", label: akad("Murabahah") },
  { judul: "Dana Kebajikan", isi: "Bantuan bagi jamaah yang membutuhkan.", label: akad("Qardhul Hasan") },
];

export const langkah: Item[] = [
  { judul: "Isi formulir", isi: "Daftar lewat website atau di sekretariat." },
  { judul: "Disetujui pengurus", isi: "Pengurus memeriksa data dan menghubungi Anda." },
  { judul: "Bayar simpanan pokok", isi: "Dibayar sekali sebagai tanda keanggotaan." },
  { judul: "Mulai bertransaksi", isi: "Menabung, mengajukan pembiayaan, dan ikut rapat anggota." },
];

export const kegiatan: Item[] = [
  { judul: "Rapat Anggota Tahunan", isi: "Pengurus menyampaikan laporan keuangan dan anggota memutuskan pembagian SHU.", label: "Setahun sekali" },
  { judul: "Kajian fikih muamalah", isi: "Belajar jual beli dan keuangan sehari-hari.", label: "Rutin" },
  { judul: "Pelatihan usaha jamaah", isi: "Pembukuan, pemasaran, dan permodalan.", label: "Berkala" },
  { judul: "Penyaluran dana kebajikan", isi: "Santunan bagi jamaah yang membutuhkan.", label: "Sepanjang tahun" },
];

export const pengurus = [
  "Ketua",
  "Sekretaris",
  "Bendahara",
  "Pengawas",
  ...(SYARIAH ? ["Dewan Pengawas Syariah"] : []),
  "Bidang Usaha",
  "Bidang Sosial",
].map((jabatan) => ({ jabatan, nama: "Nama menyusul" }));

export const faq: Item[] = [
  { judul: "Siapa yang boleh menjadi anggota?", isi: "Syarat keanggotaan akan dijelaskan pengurus saat Anda mendaftar." },
  { judul: "Apa itu SHU?", isi: "Sisa Hasil Usaha, dibagikan kepada anggota sesuai keputusan Rapat Anggota." },
  { judul: "Bagaimana jika terlambat membayar angsuran?", isi: "Segera hubungi pengurus untuk membicarakan jalan keluarnya." },
];

export const ayat = { teks: "Allah menghalalkan jual beli dan mengharamkan riba.", sumber: "QS. Al-Baqarah: 275" };

export const prinsip: Item[] = [
  { judul: "Tanpa riba", isi: "Tidak ada bunga. Setiap transaksi berupa jual beli, bagi hasil, atau pinjaman kebajikan." },
  { judul: "Diawasi Dewan Pengawas Syariah", isi: "Produk dan akad ditinjau agar sesuai prinsip syariah." },
  { judul: "Laporan terbuka", isi: "Laporan keuangan disampaikan kepada anggota di Rapat Anggota Tahunan." },
  { judul: "SHU untuk anggota", isi: "Sisa hasil usaha dibagi sesuai keputusan Rapat Anggota." },
];

// Alias terkompatibelkan untuk komponen berbahasa Inggris (tanpa duplikasi nilai)
export const KOPERASI_INFO = {
  name: info.nama,
  whatsappNumber: info.whatsapp,
  address: info.alamat,
};

export const SERVICES = layanan.map((item, index) => ({
  id: `service-${index + 1}`,
  title: item.judul,
  akad: item.label ?? "Akad Koperasi",
  summary: item.isi,
}));

export const FAQS: FaqItem[] = faq.map((item, index) => ({
  id: `faq-${index + 1}`,
  question: item.judul,
  answer: item.isi,
}));