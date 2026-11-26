// Konten profil pribadi, identitas, tentang saya, kontak, dan footer yang dapat diedit.

export const profile = {
  identity: {
    name: 'SATRIA GILANG FIRDAUS',
    monogram: 'SGF',
    headlineRole:
      'Mahasiswa Teknik Informatika | Penggiat Teknologi | Calon Pengembang & Praktisi Keamanan Siber.',
    heroGreeting: 'SATRIA GILANG FIRDAUS',
    heroTitle: 'Mahasiswa Teknik Informatika.',
    heroTagline:
      'Saya mengeksplorasi teknologi, menganalisis masalah, dan membangun solusi melalui pembelajaran dan eksperimen berkelanjutan.',
    heroContext:
      'Tertarik untuk memahami cara kerja sistem perangkat lunak dari dalam ke luar—menjembatani pengembangan praktis, penalaran analitis, dan dasar-dasar keamanan siber.',
    location: 'Indonesia',
    focusLabel: 'Pengembangan Perangkat Lunak & Keamanan Siber',
  },

  systemSpec: {
    headerLabel: 'profile.config.json',
    entries: [
      { key: 'Disiplin Ilmu', value: 'Teknik Informatika' },
      { key: 'Orientasi', value: 'Pemecahan Masalah Analitis' },
      {
        key: 'Bidang Minat',
        value: ['Pengembangan Perangkat Lunak', 'Pengembangan Web', 'Keamanan Siber'],
      },
      {
        key: 'Fokus Aktif',
        value: ['Penetration Testing', 'Bug Bounty', 'Artificial Intelligence'],
      },
      { key: 'Alur Kerja', value: 'Penelitian -> Eksperimen -> Dokumentasi' },
    ],
  },

  about: {
    education: {
      program: 'Sarjana Teknik Informatika',
      institution: 'Universitas Teknologi Bandung',
      timeframe: '2024 – Sekarang',
      courseworkNote:
        'Algorithms & Data Structures, Operating Systems, Computer Networks, Database Systems.',
    },
    paragraphs: [
      'Saya adalah mahasiswa Teknik Informatika dengan pendekatan analitis dalam memahami dan memecahkan masalah. Rasa ingin tahu utama saya terletak pada persimpangan pengembangan perangkat lunak dan keamanan siber—mempelajari tidak hanya bagaimana aplikasi dibangun, tetapi juga bagaimana aplikasi tersebut berperilaku dalam kasus-kasus ekstrem dan batasan keamanan.',
      'Saya senang menjelajahi teknologi baru, menelusuri cara kerja sistem yang mendasarinya, dan memecahkan tantangan kompleks melalui data dan penalaran logis. Daripada langsung terjun ke abstraksi, saya lebih suka memahami dasar-dasar yang membuat alat-alat tersebut andal dan aman.',
      'Dalam alur kerja harian saya, saya juga memanfaatkan alat-alat berbasis AI untuk mendukung riset teknis, mempercepat pembelajaran, mengatur dokumentasi, dan membantu pengembangan perangkat lunak—selalu memperlakukan output AI sebagai sesuatu yang perlu diverifikasi, dipahami, dan disempurnakan.',
    ],
    approachPillars: [
      {
        title: 'Berpikir Analitis',
        description:
          'Uraikan masalah teknis menjadi variabel-variabel yang jelas, periksa perilaku yang dapat diamati, dan uji hipotesis secara metodis.',
      },
      {
        title: 'Keingintahuan Sistem',
        description:
          'Telusuri lebih dalam aplikasi web, jaringan, dan sistem operasi untuk memahami mengapa sesuatu berfungsi atau gagal.',
      },
      {
        title: 'Pembelajaran yang Disengaja',
        description:
          'Pisahkan dengan jelas antara keterampilan yang dipraktikkan dengan topik yang sedang dipelajari, bangun kompetensi langkah demi langkah.',
      },
    ],
    interests: [
      'Software Development',
      'Artificial Intelligence',
      'Technology Exploration',
      'Cybersecurity',
      'Penetration Testing',
      'Bug Bounty',
    ],
  },

  contact: {
    heading: 'Hubungi Saya',
    description:
      'Saya menyambut percakapan tentang proyek pengembangan perangkat lunak dan web, kolaborasi studi keamanan siber, magang, dan peluang teknis tingkat pemula.',
    channels: [
      {
        id: 'email',
        label: 'Email',
        value: 'sendypnd@gmail.com',
        href: 'mailto:sendypnd@gmail.com',
        note: 'Terbaik untuk pertanyaan langsung, diskusi proyek, atau kolaborasi akademik.',
        isPlaceholder: false,
      },
      {
        id: 'github',
        label: 'GitHub',
        value: 'github.com/satriailang1031',
        href: 'https://github.com/satriailang1031',
        note: 'Kode sumber, repositori belajar, dan eksperimen pribadi.',
        isPlaceholder: false,
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        value: 'www.linkedin.com/in/satria-gilang-firdaus-a76b99405',
        href: 'https://www.linkedin.com/in/satria-gilang-firdaus-a76b99405',
        note: 'Latar belakang akademik, koneksi, dan pembaruan profesional.',
        isPlaceholder: false,
      },
    ],
    noFakeFormNotice: {
      title: 'Arsitektur Kontak Statis',
      description:
        'Portofolio ini sengaja tidak menyertakan formulir kontak simulasi karena berjalan sepenuhnya di sisi frontend tanpa server backend. Tautan email dan profil di samping dapat langsung digunakan. Jika formulir web ditambahkan di masa mendatang, integrasinya akan menggunakan layanan backend email seperti Resend, Formspree, atau API khusus.',
    },
  },

  footer: {
    closingStatement:
      'Dirancang dengan pendekatan informasi-utama untuk mendokumentasikan kemampuan nyata, proses belajar berkelanjutan, dan pertumbuhan rekayasa perangkat lunak.',
  },
};
