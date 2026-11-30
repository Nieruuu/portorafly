export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  file: string;
  thumbnail: string;
  /** Isi dengan URL verifikasi atau halaman sertifikat; string kosong memakai berkas lokal. */
  url: string;
}

const certificate = (id: string, title: string, issuer: string, date: string, extension: 'pdf' | 'jpg'): Omit<Certificate, 'url'> => ({
  id,
  title,
  issuer,
  date,
  file: `/certificates/${id}.${extension}`,
  thumbnail: `/certificates/thumbs/${id}.webp`,
});

// Isi properti `url` dengan URL halaman/verifikasi sertifikat saat sudah siap.
// Selama kosong, tombol akan membuka berkas sertifikat lokal di atas.
export const certificates: Certificate[] = [
  { ...certificate('wpu-belajar-laravel', 'Belajar Laravel', 'WPU Course', '29 Oktober 2026', 'jpg'), url: '' },
  { ...certificate('dicoding-linux-system-administrator', 'Menjadi Linux System Administrator', 'Dicoding', '26 November 2026', 'pdf'), url: '' },
  { ...certificate('dicoding-jaringan-komputer-pemula', 'Belajar Jaringan Komputer untuk Pemula', 'Dicoding', '13 November 2026', 'pdf'), url: '' },
  { ...certificate('dicoding-dasar-dasar-devops', 'Belajar Dasar-Dasar DevOps', 'Dicoding', '4 November 2026', 'pdf'), url: '' },
  { ...certificate('dicoding-dasar-ai', 'Belajar Dasar AI', 'Dicoding', '4 Januari 2026', 'pdf'), url: '' },
  { ...certificate('bnsp-analis-program', 'Analis Program (Program Analyst)', 'BNSP · LSP Universitas Bina Sarana Informatika', '15 September 2025', 'pdf'), url: '' },
  { ...certificate('iaii-database-systems-expert', 'Expert Database Systems', 'IAII', '16 Juli 2023', 'pdf'), url: '' },
  { ...certificate('dicoding-dasar-pemrograman-web', 'Belajar Dasar Pemrograman Web', 'Dicoding', '6 September 2022', 'pdf'), url: '' },
  { ...certificate('buildwithangga-uiux-figma', 'UI/UX Design Website Design With Figma', 'BuildWithAngga', '11 Juni 2022', 'pdf'), url: '' },
  { ...certificate('bnsp-teknik-komputer-jaringan', 'Teknik Komputer dan Jaringan · KKNI Level II', 'BNSP · LSP SMK Negeri 1 Jakarta', '31 Mei 2022', 'pdf'), url: '' },
];
