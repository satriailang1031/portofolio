// Peta perjalanan belajar teknis yang dapat diedit, terorganisir dalam 6 bidang utama.
// Memisahkan secara jelas antara topik yang sedang dipelajari dan eksplorasi berikutnya.

export const learningTracks = [
  {
    id: 'web-development',
    category: 'Pengembangan Web',
    stage: 'Fokus Aktif',
    summary:
      'Membangun antarmuka web yang bersih, mudah diakses, dan berbasis komponen, serta memahami bagaimana aplikasi frontend berkomunikasi dengan API.',
    currentlyStudying: [
      'Komposisi komponen React, state hooks, dan pola UI yang mudah diakses.',
      'Arsitektur tata letak responsif dan konsistensi sistem desain dengan Tailwind CSS.',
      'Semantik HTTP klien-server, API JSON, dan alat pengembang browser.',
    ],
    nextToExplore: [
      'Desain API backend, alur autentikasi, dan validasi input.',
      'Optimasi performa web menyeluruh dan pengujian UI otomatis.',
    ],
  },
  {
    id: 'cybersecurity-fundamentals',
    category: 'Keamanan Siber',
    stage: 'Fokus Aktif',
    summary:
      'Membangun fondasi yang kuat dalam prinsip-prinsip keamanan, pemikiran ancaman, dan penilaian kerentanan secara legal.',
    currentlyStudying: [
      '10 risiko keamanan web teratas menurut OWASP dan bagaimana kelemahan umum muncul dalam kode.',
      'Logika autentikasi, penanganan sesi, dan kontrol akses.',
      'Teknik reconnaissance terstruktur dan kebiasaan pelaporan kerentanan.',
    ],
    nextToExplore: [
      'Laboratorium penetration testing praktis di lingkungan terisolasi.',
      'Metodologi bug bounty, analisis cakupan (scope), dan penulisan PoC yang dapat direproduksi.',
    ],
  },
  {
    id: 'networking',
    category: 'Jaringan',
    stage: 'Studi Dasar',
    summary:
      'Memahami bagaimana data berpindah melalui jaringan—sangat penting untuk rekayasa perangkat lunak yang andal dan analisis keamanan.',
    currentlyStudying: [
      'Model OSI & TCP/IP, pengalamatan IP, subnetting, dan dasar-dasar routing.',
      'Protokol inti: DNS, HTTP/HTTPS, TLS handshake, dan SSH.',
    ],
    nextToExplore: [
      'Inspeksi tangkapan paket (packet capture) dan alur kerja troubleshooting jaringan.',
      'Aturan firewall, proxy, dan enumerasi layanan jaringan.',
    ],
  },
  {
    id: 'linux-sysadmin',
    category: 'Administrasi Linux & Sistem',
    stage: 'Studi Dasar',
    summary:
      'Membiasakan diri dengan lingkungan mirip Unix tempat server, container, dan perangkat keamanan berjalan.',
    currentlyStudying: [
      'Navigasi shell, izin file, pengguna/grup, dan manajemen proses.',
      'Memeriksa log sistem, layanan, dan port jaringan dari terminal.',
    ],
    nextToExplore: [
      'Skrip Bash untuk tugas administratif yang berulang.',
      'Dasar-dasar kontainerisasi (Docker) dan pengerasan server (hardening) dasar.',
    ],
  },
  {
    id: 'programming',
    category: 'Pemrograman',
    stage: 'Fokus Aktif',
    summary:
      'Memperkuat kemampuan pemecahan masalah analitis, struktur kode yang bersih, dan dasar-dasar ilmu komputer inti.',
    currentlyStudying: [
      'Struktur data, penalaran algoritmik, dan kode modular yang bersih.',
    ],
    nextToExplore: [],
  },
  {
    id: 'artificial-intelligence',
    category: 'Artificial Intelligence',
    stage: 'Terapan & Eksplorasi',
    summary:
      'Memanfaatkan alat AI secara bertanggung jawab untuk produktivitas sambil mempelajari konsep teknis di balik sistem AI modern.',
    currentlyStudying: [
      'Alur kerja yang efektif dengan bantuan AI untuk riset teknis, tinjauan kode, dan pembelajaran.',
      'Penyusunan struktur prompt yang jelas, kebiasaan verifikasi, dan pengenalan keterbatasan model.',
    ],
    nextToExplore: [],
  },
];
