import taxmap from '../../assets/projects/taxmap.webp';
import automation from '../../assets/projects/automation.webp';
import blog from '../../assets/projects/laravelblog.webp';
import revishit from '../../assets/projects/revishit.webp';
import genz from '../../assets/projects/genz.webp';
import phoenixSpace from '../../assets/projects/phoenix-space.webp';
import codachop from '../../assets/projects/codachop.webp';
import posInventory from '../../assets/projects/pos-inventory.webp';
import komplekHariBahagia from '../../assets/projects/komplek-hari-bahagia.webp';
import naystreat from '../../assets/projects/naystreat.webp';

export interface Project {
  id: string; title: string; category: string; description: string;
  skills: string[]; tags?: string[]; color: string;
  image?: string; imageAlt?: string; github?: string; live?: string; liveLabel?: string;
  visibility: 'public' | 'confidential' | 'pending';
  details: string[];
}

export const projects: Project[] = [
  {
    id: 'revishit', title: 'Revishit', category: 'Aplikasi pendidikan', color: '#D8EE91',
    description: 'Revishit membantu peserta mengelola pendaftaran, pembayaran, dan pengiriman dokumen dalam satu aplikasi. Admin dapat meninjau dokumen dan mencatat revisi.',
    skills: ['laravel', 'react', 'typescript', 'tailwind'], tags: ['Inertia'], visibility: 'public', live: 'https://revishit.com',
    image: revishit, imageAlt: 'Tampilan halaman utama Revishit Consulting',
    details: [
      'Peserta dapat mengelola keanggotaan, melihat jadwal, dan mengirim dokumen melalui akun mereka.',
      'Catatan admin dan konfirmasi revisi tersimpan dalam alur peninjauan. Tautan Google Docs tetap sama sepanjang proses.',
      'Admin dapat menyimpan draf, melihat pratinjau, dan menerbitkan halaman melalui editor konten.',
    ],
  },
  {
    id: 'taxation-map', title: 'Taxation Map', category: 'Aplikasi geospasial · versi 2.0', color: '#B9D8E8',
    description: 'Saya mengembangkan aplikasi pemetaan ini selama magang di Cartenz. Pengguna dapat menandai objek pajak, mengubah batasnya, dan memperbarui atributnya.',
    skills: ['laravel', 'react', 'typescript', 'openlayers'], tags: ['Inertia'], visibility: 'public',
    image: taxmap, imageAlt: 'Peta objek pajak pada Taxation Map versi sebelumnya',
    details: ['Versi 2.0 menggunakan Laravel 13, React 19, Inertia 3, TypeScript, dan OpenLayers 10.', 'Pengguna dapat mengelola lapisan peta, menyunting geometri, serta menggabungkan atau membagi objek spasial.', 'Gambar pratinjau menampilkan versi sebelumnya.', 'Akses repositori versi 2.0 bersifat terbatas.'],
  },
  {
    id: 'automation', title: 'Automation Deployment', category: 'DevOps dan otomatisasi', color: '#C6CDEF',
    description: 'Selama magang di Cartenz Technology Indonesia, saya menggunakan Python dan Docker untuk mengotomatiskan tahapan deployment yang sebelumnya perlu dijalankan berulang kali.',
    skills: ['python', 'docker'], visibility: 'confidential', image: automation,
    imageAlt: 'Ilustrasi alur otomatisasi deployment',
    details: ['Dalam wawancara, saya dapat menjelaskan peran saya dan pendekatan teknis proyek sesuai ketentuan kerahasiaan perusahaan.'],
  },
  {
    id: 'blog', title: 'Blog Post Laravel', category: 'Proyek mandiri', color: '#F5CBB9',
    description: 'Saya membuat aplikasi blog ini untuk mempelajari Laravel. Pengguna dapat menulis, menyunting, dan menghapus artikel.',
    skills: ['laravel', 'mysql', 'tailwind'], tags: ['Breeze'], visibility: 'public', image: blog,
    imageAlt: 'Tampilan aplikasi Blog Post Laravel',
    github: 'https://github.com/Nieruuu/blogwpu-belajarlaravel', live: 'https://raflyblog.free.laravel.cloud',
    details: ['Aplikasi menggunakan Laravel dan Breeze, dengan MySQL untuk menyimpan artikel dan Tailwind CSS untuk antarmuka.'],
  },
  {
    id: 'pos-inventory', title: 'POS Inventory', category: 'Aplikasi ritel · Rafly Helm',
    description: 'Saya membangun sistem POS dan inventaris untuk Rafly Helm dengan integrasi AI Gemini dan otomatisasi workflow melalui n8n. Dashboard owner merangkum omzet, laba, transaksi, dan stok untuk membantu operasional toko.',
    skills: ['laravel', 'livewire', 'tailwind', 'mysql'], tags: ['Flux UI', 'AI integration', 'n8n automation'], color: '#F1D884', visibility: 'public',
    image: posInventory, imageAlt: 'Dashboard owner POS Rafly Helm dengan ringkasan omzet, laba, transaksi, stok, dan menu cepat',
    details: [
      'Dibangun dengan Laravel 13, Livewire 4, Tailwind CSS 4, Flux UI, dan MySQL.',
      'Sistem POS terintegrasi dengan AI dan n8n automation untuk mendukung otomatisasi alur kerja toko.',
      'Modul kasir mencakup pencarian produk, kuantitas, diskon, metode pembayaran, dan pencetakan struk termal.',
      'Dashboard owner menampilkan ringkasan omzet, laba, transaksi, dan stok. Pemilik juga mengelola produk, kategori, serta pergerakan stok.',
      'Akses repositori bersifat terbatas.',
    ],
  },
  {
    id: 'komplek-hari-bahagia', title: 'Website Ucapan Ulang Tahun', category: 'Permainan web 3D',
    description: 'Permainan eksplorasi untuk menyampaikan ucapan ulang tahun. Pemain menyusuri dua kampung di tepi sungai, berbincang dengan warga, lalu membuka hadiah dan surat digital.',
    skills: ['react', 'typescript'], tags: ['Three.js', 'React Three Fiber', 'Vite'],
    color: '#DCEBF1', visibility: 'public', live: 'https://hbdepi2.vercel.app/',
    image: komplekHariBahagia, imageAlt: 'Tangkapan layar permainan 3D Komplek Hari Bahagia dengan karakter Evy dan lingkungan kampung',
    details: [
      'Pemain dapat memakai keyboard di komputer atau joystick sentuh di ponsel. Peta menunjukkan tujuan berikutnya.',
      'Three.js dan React Three Fiber menampilkan lingkungan 3D dengan siklus siang dan malam. Lampu jalan dan rumah menyala saat sore.',
      'Antarmuka dan alur permainan ditulis dengan React dan TypeScript. Vite menghasilkan situs statis yang bisa dimainkan langsung di browser.',
    ],
  },
  {
    id: 'genz-genshin-guide', title: 'Genz: Genshin Guide', category: 'Website panduan game', color: '#B7D6E7',
    description: 'Genz merangkum panduan pemula Genshin Impact dalam satu halaman, mulai dari eksplorasi, karakter, elemen, dan artefak hingga informasi region.',
    skills: ['html', 'css', 'javascript'], visibility: 'public', live: 'https://genshin-guide-beta.vercel.app/',
    image: genz, imageAlt: 'Tangkapan layar situs Genz dengan panduan Genshin Impact berbahasa Indonesia',
    details: [
      'Navigasi Beranda, Guide, dan Region membawa pengunjung ke bagian terkait dengan smooth scroll.',
      'Bagian panduan menjelaskan eksplorasi dunia terbuka, pengembangan karakter, reaksi elemen, dan pemilihan artefak.',
      'Kartu bergambar memperkenalkan Liyue, Mondstadt, Inazuma, dan Sumeru.',
      'Situs dibuat sebagai halaman statis dengan HTML, CSS, dan JavaScript.',
    ],
  },
  {
    id: 'phoenix-space', title: 'Phoenix Space', category: 'Company profile · gaming space', color: '#F2A263',
    description: 'Company profile Phoenix Space memperkenalkan gaming space dan merangkum informasi yang dibutuhkan pengunjung, dari layanan dan daftar harga hingga feedback dan kontak.',
    skills: ['html', 'css', 'javascript', 'php'], visibility: 'public', live: 'https://warnet-company-profile.vercel.app/',
    image: phoenixSpace, imageAlt: 'Halaman utama Phoenix Space dengan foto gaming PC dan navigasi layanan',
    details: [
      'Navigasi satu halaman menghubungkan bagian Home, About, Services, Price List, Feedback, dan Contact.',
      'Bagian layanan menyorot makanan dan minuman, harga terjangkau, serta ruang yang nyaman dan bersih.',
      'Daftar harga dan form masukan memberi pengunjung gambaran layanan dan cara menyampaikan feedback.',
      'Sumber proyek menggunakan HTML, CSS, JavaScript, dan PHP.',
    ],
  },
  {
    id: 'naystreat', title: 'Nay’s Treats', category: 'Website UMKM · dimsum pre-order', color: '#F2B8C0',
    description: 'Website untuk Nay’s Treats, usaha dimsum dan hadiah di sekitar UPI Setiabudi, Bandung. Pengunjung dapat melihat menu, menyusun keranjang pre-order, lalu mengirim pesanan langsung lewat WhatsApp.',
    skills: ['html', 'css', 'javascript'], visibility: 'public', live: 'https://dimsumnay.vercel.app/',
    github: 'https://github.com/Nieruuu/naystreat',
    image: naystreat, imageAlt: 'Beranda Nay’s Treats dengan ilustrasi kukusan dimsum dan tombol ORDER di latar merah',
    details: [
      'Menu dibagi ke kategori Reguler, Supplier, dan Special melalui tab yang bisa dipakai dengan keyboard.',
      'Keranjang pre-order tersimpan di localStorage dan menyusun pesan WhatsApp berisi daftar item, total harga, dan lokasi pengambilan.',
      'Animasi tambah ke keranjang, parallax di hero, efek tilt pada kartu produk, dan carousel testimoni yang bisa di-drag tetap menghormati prefers-reduced-motion.',
      'Situs dibuat sebagai halaman statis dengan HTML, CSS, dan JavaScript, lalu di-deploy ke Vercel.',
    ],
  },
  {
    id: 'codachop-ui', title: 'CodaChop Top-Up Store', category: 'Prototype UI/UX · game top-up', color: '#BFC9F6',
    description: 'Prototype CodaChop mengadaptasi pengalaman top-up game ala Codashop dengan identitas visual sendiri. Pengunjung dapat menjelajahi kategori game dan pilihan skin/item dari satu halaman.',
    skills: [], tags: ['Figma', 'UI/UX', 'Prototype interaktif'], visibility: 'public',
    live: 'https://www.figma.com/proto/qTl72iS4cTZROCdcn5d9c5/style-guide?node-id=5-32&p=f&t=RxaTzcxkx5JcoegQ-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=5%3A32',
    liveLabel: 'Lihat prototype', image: codachop,
    imageAlt: 'Beranda CodaChop dengan katalog game top-up, tombol login, dan kartu item game',
    details: [
      'Hero memperkenalkan layanan top-up dan menyediakan pintasan Explore.',
      'Kategori game mengarahkan perhatian ke katalog Popular Skins/Item.',
      'Kartu item menampilkan karakter, nominal, dan tombol beli sebagai bagian dari alur belanja visual.',
      'Prototype menampilkan navigasi Game, Account, Help, serta kontrol Login dan Sign in.',
      'Rancangan ini berupa prototype interaktif Figma, bukan sistem transaksi aktif.',
    ],
  },
  {
    id: 'school-attendance-app', title: 'Aplikasi Absensi SMKN 34', category: 'Prototype aplikasi mobile · pendidikan', color: '#A9D8F2',
    description: 'Prototype aplikasi mobile absensi untuk siswa SMKN 34 Jakarta. Desain ini menyatukan akses kehadiran, pemindaian barcode, jadwal pelajaran, pengajuan surat, dan informasi akademik.',
    skills: [], tags: ['Figma', 'UI/UX', 'Aplikasi mobile'], visibility: 'public',
    live: 'https://www.figma.com/proto/Dov1pZwIjE4ZHPUKWf4deV/Project_IMK?node-id=3-15&p=f&t=hGg6GJkI96GiLEp4-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A15',
    liveLabel: 'Lihat prototype',
    details: [
      'Layar login menyediakan akses username dan password untuk siswa.',
      'Dashboard merangkum pelajaran hari ini, berita akademik, dan pintasan ke kehadiran, pengajuan surat, bimbingan konseling, serta kalender akademik.',
      'Alur barcode menampilkan pemindai untuk proses absensi.',
      'Proyek ini berupa prototype rancangan aplikasi mobile di Figma.',
    ],
  },
];
