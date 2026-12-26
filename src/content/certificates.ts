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
  { ...certificate('dicoding-aplikasi-web-react', 'Belajar Membuat Aplikasi Web dengan React', 'Dicoding', '26 Desember 2026', 'pdf'), url: 'https://www.dicoding.com/certificates/98XW800M0PM3' },
  { ...certificate('dicoding-dasar-sql', 'Belajar Dasar Structured Query Language (SQL)', 'Dicoding', '18 Desember 2026', 'pdf'), url: 'https://www.dicoding.com/certificates/RVZKM01ENXD5' },
  { ...certificate('dicoding-implementasi-ci-cd', 'Belajar Implementasi CI/CD', 'Dicoding', '18 Desember 2026', 'pdf'), url: 'https://www.dicoding.com/certificates/07Z6Q7L3RZQR' },
  { ...certificate('wpu-belajar-laravel', 'Belajar Laravel', 'WPU Course', '29 Oktober 2026', 'jpg'), url: 'https://learn.wpucourse.id/certificate/92EEDTBE' },
  { ...certificate('dicoding-linux-system-administrator', 'Menjadi Linux System Administrator', 'Dicoding', '26 November 2026', 'pdf'), url: 'https://www.dicoding.com/certificates/GRX5035QRZ0M' },
  { ...certificate('dicoding-jaringan-komputer-pemula', 'Belajar Jaringan Komputer untuk Pemula', 'Dicoding', '13 November 2026', 'pdf'), url: 'https://www.dicoding.com/certificates/RVZKMWOMNXD5' },
  { ...certificate('dicoding-dasar-dasar-devops', 'Belajar Dasar-Dasar DevOps', 'Dicoding', '4 November 2026', 'pdf'), url: 'https://www.dicoding.com/certificates/JLX1K4O1JP72' },
  { ...certificate('dicoding-dasar-ai', 'Belajar Dasar AI', 'Dicoding', '4 Januari 2026', 'pdf'), url: 'https://www.dicoding.com/certificates/QLZ9NVLMDZ5D' },
  { ...certificate('bnsp-analis-program', 'Analis Program (Program Analyst)', 'BNSP · LSP Universitas Bina Sarana Informatika', '15 September 2025', 'pdf'), url: 'https://www.dicoding.com/certificates/92EEDTBE' },
  { ...certificate('iaii-database-systems-expert', 'Expert Database Systems', 'IAII', '16 Juli 2023', 'pdf'), url: 'https://www.dicoding.com/certificates/92EEDTBE' },
  { ...certificate('dicoding-dasar-pemrograman-web', 'Belajar Dasar Pemrograman Web', 'Dicoding', '6 September 2022', 'pdf'), url: 'https://www.dicoding.com/certificates/MEPJE1N8LX3V' },
  { ...certificate('dicoding-dasar-pemrograman-javascript', 'Belajar Dasar Pemrograman JavaScript', 'Dicoding', '5 Maret 2023', 'pdf'), url: 'https://www.dicoding.com/certificates/07Z6GY3YYXQR' },
  { ...certificate('buildwithangga-uiux-figma', 'UI/UX Design Website Design With Figma', 'BuildWithAngga', '11 Juni 2022', 'pdf'), url: 'https://www.dicoding.com/certificates/92EEDTBE' },
  { ...certificate('bnsp-teknik-komputer-jaringan', 'Teknik Komputer dan Jaringan · KKNI Level II', 'BNSP · LSP SMK Negeri 1 Jakarta', '31 Mei 2022', 'pdf'), url: 'https://www.dicoding.com/certificates/92EEDTBE' },
];
