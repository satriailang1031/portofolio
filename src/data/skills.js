// Inventaris keterampilan yang dapat diedit.
// Gunakan label status kemampuan secara jujur:
// - "Dipraktikkan"      -> Sudah digunakan langsung dalam tugas kuliah atau latihan pribadi
// - "Familiar"          -> Pemahaman kerja dasar; masih terus memperdalam
// - "Sedang Dipelajari" -> Sedang aktif dipelajari saat ini
// - "Dieksplorasi"      -> Ketertarikan awal dan eksperimen tahap awal

export const skillStatuses = [
  'Semua',
  'Dipraktikkan',
  'Familiar',
  'Sedang Dipelajari',
  'Dieksplorasi',
];

export const skillCategories = [
  {
    id: 'pemrograman-pengembangan',
    title: 'Pemrograman & Pengembangan',
    description: 'Dasar-dasar pemrograman dan rekayasa perangkat lunak.',
    items: [
      {
        name: 'JavaScript (ES6+)',
        status: 'Sedang Dipelajari',
        description:
          'Digunakan untuk antarmuka web interaktif, perilaku DOM, dan logika frontend.',
        isPlaceholder: false,
      },
      {
        name: 'Python',
        status: 'Sedang Dipelajari',
        description:
          'Mempelajari untuk scripting, pemecahan masalah, otomatisasi, dan alat keamanan.',
        isPlaceholder: false,
      },
      {
        name: 'C / C++ atau Java',
        status: 'Sedang Dipelajari',
        description:
          'Memiliki pemahaman tentang struktur dan logika pemrograman melalui mata kuliah Informatika.',
        isPlaceholder: false,
      },
      {
        name: 'Data Structures & Algorithms',
        status: 'Sedang Dipelajari',
        description:
          'Mempraktikkan dekomposisi masalah logis, analisis kompleksitas, dan struktur data inti.',
        isPlaceholder: false,
      },
    ],
  },
  {
    id: 'cybersecurity',
    title: 'Keamanan Siber',
    description:
      'Studi tentang dasar-dasar keamanan, kesadaran defensif, dan metodologi ofensif.',
    items: [
      {
        name: 'Web Application Security (OWASP)',
        status: 'Sedang Dipelajari',
        description:
          'Mempelajari tentang kerentanan web umum, kelemahan validasi input, dan konsep autentikasi.',
        isPlaceholder: false,
      },
      {
        name: 'Metodologi Penetration Testing',
        status: 'Dieksplorasi',
        description:
          'Mempelajari metodologi pengintaian, enumerasi, dan analisis kerentanan yang terstruktur.',
        isPlaceholder: false,
      },
      {
        name: 'Bug Bounty Fundamentals',
        status: 'Dieksplorasi',
        description:
          'Mempelajari dasar-dasar bug bounty dan pengujian keamanan berbasis ruang lingkup yang bertanggung jawab.',
        isPlaceholder: false,
      },
      {
        name: 'Networking & Traffic Analysis',
        status: 'Sedang Dipelajari',
        description:
          'Mempelajari TCP/IP, DNS, HTTP/S, dan konsep inspeksi tingkat paket.',
        isPlaceholder: false,
      },
    ],
  },
  {
    id: 'dev-tools',
    title: 'Alat Pengembangan',
    description: 'Kontrol versi, lingkungan kerja, dan utilitas rekayasa harian.',
    items: [
      {
        name: 'Git & GitHub',
        status: 'Sedang Dipelajari',
        description:
          'Pelacakan versi, alur kerja percabangan, kebersihan commit, dan manajemen repositori.',
        isPlaceholder: false,
      },
      {
        name: 'VS Code / Code Editors',
        status: 'Sedang Dipelajari',
        description:
          'Lingkungan pengembangan harian dengan debugging, linting, dan integrasi terminal.',
        isPlaceholder: false,
      },
      {
        name: 'Baris Perintah Linux',
        status: 'Sedang Dipelajari',
        description:
          'Menavigasi sistem file, izin akses, utilitas shell, dan inspeksi proses.',
        isPlaceholder: false,
      },
      {
        name: 'AI Automation',
        status: 'Sedang Dipelajari',
        description:
          'Penggunaan teknologi kecerdasan buatan (AI) untuk membantu otomatisasi pekerjaan atau alur proses.',
        isPlaceholder: false,
      },
    ],
  },
  {
    id: 'ai-productivity',
    title: 'AI Tools & Produktivitas',
    description:
      'Menggunakan AI secara bijak untuk mempercepat pemahaman, penelitian, dan pelaksanaan.',
    items: [
      {
        name: 'Penelitian & Pembelajaran dengan Bantuan AI',
        status: 'Dipraktikkan',
        description:
          'Mensintesis dokumentasi, mengeksplorasi konsep yang baru dipelajari, dan memverifikasi model mental.',
        isPlaceholder: false,
      },
      {
        name: 'AI Coding Assistants',
        status: 'Dipraktikkan',
        description:
          'Mendukung pembuatan prototipe, debugging, dan refactoring sambil meninjau semua output secara manual.',
        isPlaceholder: false,
      },
      {
        name: 'Penyusunan Prompt & Desain Konteks',
        status: 'Familiar',
        description:
          'Menulis spesifikasi teknis dan batasan yang jelas untuk kolaborasi AI yang akurat.',
        isPlaceholder: false,
      },
    ],
  },
];
