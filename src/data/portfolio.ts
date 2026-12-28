export type Lang = "id" | "en";

export interface LocalizedText {
  id: string;
  en: string;
}

export interface ProjectItem {
  id: string;
  title: LocalizedText;
  shortDesc: LocalizedText;
  category: "web-db" | "data-admin";
  categoryLabel: LocalizedText;
  year: string;
  role: LocalizedText;
  tech: string[];
  accent: string;
  mockupType: "anyrun" | "voluntara" | "eventku" | "mpl" | "loket23";
  imageUrl?: string;
  imageFit?: "cover-top" | "cover-center" | "contain";
  isPrivateRepo?: boolean;
  problem: LocalizedText;
  solution: LocalizedText;
  highlights: {
    id: string[];
    en: string[];
  };
  demoUrl?: string;
  repoUrl?: string;
}

export interface TraitCard {
  id: string;
  tag: string;
  title: LocalizedText;
  description: LocalizedText;
  accent: string;
}

export const PROFILE = {
  name: "RAFLY ARRASYID",
  shortName: "RAFLY",
  initials: "RA",
  location: "Jakarta Barat, Indonesia",
  email: "raflyarrasyid23@gmail.com",
  phone: "+62-857-7417-0708",
  whatsappUrl: "https://wa.me/6285774170708",
  linkedinUrl: "https://www.linkedin.com/in/rafly-arrasyid-0a6a3b422",
  githubUrl: "https://github.com/RaflyArrasyud",
  resumeUrl: "/cv-rafly-arrasyid.pdf",
  avatarUrl: "/images/rafly-avatar.jpg?v=5",
  heroPortraitUrl: "/images/rafly-hero.png?v=4",
  lanyardPhotoUrl: "/images/rafly-lanyard.jpg?v=5",
};

export const UI_COPY = {
  nav: {
    work: { id: "PROYEK", en: "WORK" },
    capabilities: { id: "KEAHLIAN", en: "WHAT I CAN DO" },
    about: { id: "TENTANG", en: "ABOUT" },
    hireMe: { id: "Hubungi Saya", en: "Hire Me" },
  },
  hero: {
    roleBadge: {
      id: "Web Developer · Database · Data Analyst · Administrasi",
      en: "Web Developer · Database · Data Analyst · Administration",
    },
    scrollDown: { id: "GULIR KE BAWAH", en: "SCROLL DOWN" },
  },
  about: {
    eyebrow: { id: "TENTANG SAYA", en: "ABOUT ME" },
    headline: {
      id: "Membangun Web. Merapikan Data.",
      en: "Building Web Apps. Making Sense of Data.",
    },
    stats: [
      {
        label: { id: "KULIAH", en: "EDUCATION" },
        value: { id: "S1 Sistem Informasi", en: "Information Systems" },
      },
      {
        label: { id: "PROYEK", en: "PROJECTS" },
        value: { id: "5 Proyek Utama", en: "5 Key Projects" },
      },
      {
        label: { id: "SERTIFIKASI", en: "CERTIFIED" },
        value: { id: "BNSP Administrasi", en: "BNSP Office Admin" },
      },
    ],
    bioParagraph1: {
      id: "Saya Rafly Arrasyid, lulusan SMKN 15 Jakarta jurusan Otomatisasi Tata Kelola Perkantoran dan sekarang kuliah S-1 Sistem Informasi di Universitas Gunadarma. Latar belakang administrasi membiasakan saya bekerja rapi dengan dokumen, angka, dan jadwal.",
      en: "I'm Rafly Arrasyid, an Office Administration graduate from SMKN 15 Jakarta currently studying Information Systems at Universitas Gunadarma. My administrative background trained me to keep records, numbers, and workflows clean.",
    },
    bioParagraph2: {
      id: "Sehari-hari saya membantu operasional di Lembaga Pengembangan Universitas Gunadarma (LOKET23)—mulai dari rekap Virtual Account, pendataan peserta workshop, sampai admin Instagram—sambil mengerjakan proyek web Laravel, React, MySQL, Oracle SQL, serta analisis data di Excel.",
      en: "Day to day, I handle operations at Lembaga Pengembangan Universitas Gunadarma (LOKET23)—reconciling Virtual Account payments, tracking workshop participants, and running Instagram—while building Laravel, React, MySQL, and Oracle SQL apps alongside Excel data analysis.",
    },
    resumePrompt: {
      id: "Mau lihat detail lengkap riwayat pendidikan dan pengalaman?",
      en: "Want the full breakdown of my education and experience?",
    },
    resumeLink: {
      id: "Buka CV (PDF)",
      en: "Open Resume (PDF)",
    },
    currentlyLabel: { id: "FOKUS SAAT INI", en: "CURRENTLY" },
    currently: [
      {
        label: { id: "Coding", en: "Building" },
        text: {
          id: "Aplikasi web Laravel, React & database MySQL",
          en: "Laravel & React web apps backed by MySQL",
        },
        icon: "code",
      },
      {
        label: { id: "Operasional", en: "Managing" },
        text: {
          id: "Rekap VA & pendataan peserta di LOKET23",
          en: "VA recaps & participant tracking at LOKET23",
        },
        icon: "database",
      },
      {
        label: { id: "Data", en: "Analyzing" },
        text: {
          id: "Uji korelasi, cleaning data & grafik Excel",
          en: "Correlation tests, data cleaning & Excel charts",
        },
        icon: "chart",
      },
    ],
    experienceTitle: {
      id: "Pengalaman & Pendidikan",
      en: "Experience & Education",
    },
    timeline: [
      {
        period: "2026 — Sekarang",
        role: {
          id: "Admin & Pengelola Data — LOKET23",
          en: "Admin & Data Coordinator — LOKET23",
        },
        org: "Lembaga Pengembangan Universitas Gunadarma",
        desc: {
          id: "Rekap pembayaran Virtual Account, rekap workshop, pendataan mahasiswa peserta kursus, dan admin Instagram.",
          en: "Virtual Account & workshop payment recaps, course participant data tracking, and Instagram administration.",
        },
      },
      {
        period: "2024 — Sekarang",
        role: {
          id: "S-1 Sistem Informasi",
          en: "B.Sc. Information Systems",
        },
        org: "Universitas Gunadarma",
        desc: {
          id: "Mengerjakan sistem web Laravel & React, perancangan tabel MySQL/Oracle SQL/SQLite, dan analisis statistik.",
          en: "Coursework & projects in Laravel/React web systems, MySQL/Oracle SQL/SQLite databases, and statistics.",
        },
      },
      {
        period: "Jan — Mar 2022",
        role: {
          id: "PKL — Copywriter & Laporan Mingguan",
          en: "Intern — Copywriter & Weekly Reporting",
        },
        org: "Mandiri Digital Universe",
        desc: {
          id: "Menulis naskah konten digital (Spotify) dan menyusun laporan evaluasi mingguan dalam bentuk slide presentasi.",
          en: "Wrote scripts for Spotify digital content and compiled weekly evaluation decks for the team.",
        },
      },
    ],
  },
  capabilities: {
    eyebrow: { id: "KEAHLIAN", en: "CAPABILITIES" },
    headline: { id: "Yang Biasa Saya Kerjakan", en: "What I Work With" },
    subtitle: {
      id: "Dari membangun halaman web dan tabel database sampai merapikan rekapan transaksi dan membaca pola data di spreadsheet.",
      en: "From writing web apps and relational tables to reconciling payment recaps and finding patterns in spreadsheets.",
    },
    cards: [
      {
        number: "01",
        kicker: { id: "WEB & DATABASE", en: "WEB & DATABASE" },
        title: {
          id: "Web Development & Basis Data",
          en: "Web Development & Databases",
        },
        description: {
          id: "Membuat aplikasi web dengan Laravel, PHP, React, dan Next.js—lengkap dengan sistem login multi-role, integrasi pembayaran sandbox, serta struktur tabel MySQL, Oracle SQL, dan SQLite.",
          en: "Building web applications with Laravel, PHP, React, and Next.js—complete with multi-role auth, sandbox payment flows, and normalized MySQL, Oracle SQL, and SQLite schemas.",
        },
        tags: [
          "Laravel 10 / 12",
          "PHP 8",
          "React & Next.js",
          "TypeScript",
          "MySQL",
          "Oracle SQL",
          "SQLite & Firebase",
          "Tailwind CSS",
          "Midtrans QRIS",
        ],
      },
      {
        number: "02",
        kicker: { id: "DATA & ADMINISTRASI", en: "DATA & ADMINISTRATION" },
        title: {
          id: "Analisis Data & Administrasi",
          en: "Data Analysis & Administration",
        },
        description: {
          id: "Mengolah data mentah di Microsoft Excel dan Google Sheets, menghitung korelasi statistik, memvalidasi rekapan Virtual Account, serta mengelola arsip dokumen sesuai standar BNSP.",
          en: "Cleaning raw records in Excel and Google Sheets, running statistical correlation checks, reconciling Virtual Account recaps, and maintaining BNSP-standard digital archives.",
        },
        tags: [
          "Microsoft Excel",
          "Spearman Correlation",
          "Data Cleaning",
          "Scatter Plot & Charts",
          "Google Workspace",
          "Rekap Virtual Account",
          "Pengarsipan Dokumen",
          "Laporan Mingguan",
        ],
      },
    ],
  },
  work: {
    eyebrow: { id: "PROYEK PILIHAN", en: "SELECTED WORK" },
    headline: { id: "Galeri Proyek", en: "Work Gallery" },
    subtitle: {
      id: "Beberapa proyek web, analisis data, dan pekerjaan operasional yang benar-benar saya bangun dan jalankan.",
      en: "Real web applications, data analyses, and operational workflows I've built and run.",
    },
    viewMore: { id: "Tampilan Grid", en: "Grid View" },
    viewLess: { id: "Tampilan 3D Carousel", en: "3D Carousel" },
    viewProject: { id: "Baca Studi Kasus", en: "Read Case Study" },
    filters: {
      all: { id: "Semua", en: "All" },
      "web-db": { id: "Web & Database", en: "Web & Database" },
      "data-admin": { id: "Data & Administrasi", en: "Data & Admin" },
    },
    modal: {
      problem: { id: "Masalah", en: "Problem" },
      solution: { id: "Yang Saya Kerjakan", en: "What I Built" },
      highlights: { id: "Hasil & Fitur", en: "Key Details" },
      techStack: { id: "Tools & Stack", en: "Stack & Tools" },
      github: { id: "Buka Repo GitHub", en: "Open GitHub Repo" },
      githubProfile: { id: "Profil GitHub", en: "GitHub Profile" },
      privateRepo: { id: "Repository Privat", en: "Private Repository" },
      demo: { id: "Live Demo", en: "Live Demo" },
      close: { id: "Tutup", en: "Close" },
    },
  },
  contactModal: {
    eyebrow: { id: "KONTAK", en: "CONTACT" },
    title: { id: "Hubungi Rafly Arrasyid", en: "Contact Rafly Arrasyid" },
    subtitle: {
      id: "Silakan hubungi saya untuk diskusi magang, pekerjaan administrasi/data, atau proyek pembuatan web.",
      en: "Reach out anytime for internships, administration or data roles, or web development projects.",
    },
    tabQuick: { id: "Kontak Langsung", en: "Direct Links" },
    tabForm: { id: "Tulis Pesan", en: "Write Message" },
    emailLabel: { id: "Kirim Email", en: "Send Email" },
    waLabel: { id: "WhatsApp", en: "WhatsApp" },
    linkedinLabel: { id: "LinkedIn", en: "LinkedIn" },
    githubLabel: {
      id: "GitHub (@RaflyArrasyud)",
      en: "GitHub (@RaflyArrasyud)",
    },
    cvLabel: { id: "Unduh CV (PDF)", en: "Download Resume (PDF)" },
    copyEmail: { id: "Salin", en: "Copy" },
    copied: { id: "Tersalin", en: "Copied" },
    form: {
      nameLabel: { id: "Nama", en: "Name" },
      namePlaceholder: { id: "Nama Anda / Perusahaan", en: "Your name or company" },
      emailLabel: { id: "Email (opsional)", en: "Email (optional)" },
      emailPlaceholder: { id: "nama@email.com", en: "you@company.com" },
      messageLabel: { id: "Pesan", en: "Message" },
      messagePlaceholder: {
        id: "Tulis keperluan atau detail singkat di sini...",
        en: "Write a brief note about your inquiry...",
      },
      sendEmailBtn: { id: "Buka di Email", en: "Send via Email" },
      sendWaBtn: { id: "Kirim WhatsApp", en: "Send on WhatsApp" },
      successMsg: {
        id: "Pesan sudah disiapkan di aplikasi Email / WhatsApp Anda.",
        en: "Your message is ready in your Email / WhatsApp app.",
      },
    },
  },
  footer: {
    rights: {
      id: "Hak cipta dilindungi.",
      en: "All rights reserved.",
    },
    backToTop: { id: "Ke Atas", en: "Back to Top" },
  },
};

export const TRAIT_CARDS: TraitCard[] = [
  {
    id: "rekap",
    tag: "01 / KEBIASAAN KERJA",
    title: { id: "Teliti Saat Rekap", en: "Careful with Numbers" },
    description: {
      id: "Terbiasa mengecek ulang pembayaran Virtual Account dan data peserta agar tidak ada entri ganda atau selisih.",
      en: "Used to double-checking Virtual Account logs and participant sheets so entries stay clean and matched.",
    },
    accent: "from-blue-500/15 to-transparent",
  },
  {
    id: "arsip",
    tag: "02 / KEBIASAAN KERJA",
    title: { id: "Rapi & Terdokumentasi", en: "Documented & Organized" },
    description: {
      id: "Berbekal sertifikasi BNSP Administrasi Perkantoran—penamaan file, tabel, dan catatan kerja selalu konsisten.",
      en: "Trained under BNSP Office Administration standards—consistent file naming, clean folders, and readable tables.",
    },
    accent: "from-emerald-500/15 to-transparent",
  },
  {
    id: "data",
    tag: "03 / KEBIASAAN KERJA",
    title: { id: "Cek Data Sebelum Menyimpulkan", en: "Verify Before Concluding" },
    description: {
      id: "Lebih suka melihat angka dan uji korelasi dulu sebelum membuat kesimpulan, seperti di studi MPL S17.",
      en: "Prefer checking actual numbers and correlation formulas before drawing conclusions, as in my MPL S17 study.",
    },
    accent: "from-violet-500/15 to-transparent",
  },
  {
    id: "build",
    tag: "04 / KEBIASAAN KERJA",
    title: { id: "Belajar Lewat Proyek Nyata", en: "Learn by Shipping" },
    description: {
      id: "Langsung praktik membuat aplikasi nyata dari Laravel + MySQL hingga React + Firebase untuk memahami alurnya.",
      en: "Learn new tools by building working projects across Laravel, MySQL, React, and Firebase.",
    },
    accent: "from-amber-500/15 to-transparent",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "anyrun-id",
    title: {
      id: "ANYRUN.id — Platform Penemuan & Promosi Event",
      en: "ANYRUN.id — Event Discovery & Promotion Platform",
    },
    shortDesc: {
      id: "Web aplikasi full-stack untuk katalog, promosi, dan manajemen event berbasis Laravel 12, Inertia React (TypeScript), Tailwind v4, dan MySQL.",
      en: "Full-stack event catalog, promotion, and management app built with Laravel 12, Inertia React (TypeScript), Tailwind v4, and MySQL.",
    },
    category: "web-db",
    categoryLabel: { id: "Web & Database", en: "Web & Database" },
    year: "2026",
    role: {
      id: "Full-Stack Web Developer",
      en: "Full-Stack Web Developer",
    },
    tech: ["Laravel 12", "Inertia React", "TypeScript", "Tailwind v4", "MySQL", "PHP 8.4"],
    accent: "#3B82F6",
    mockupType: "anyrun",
    imageUrl: "/images/projects/anyrun-id.png",
    imageFit: "cover-top",
    isPrivateRepo: true,
    demoUrl: "https://anyrun.id",
    problem: {
      id: "Membangun portal event yang cepat seperti SPA tanpa harus memisahkan proyek API dan frontend secara rumit, sekaligus mendukung manajemen role dan data MySQL.",
      en: "Building an SPA-like event directory with multi-role admin management and MySQL storage without overcomplicating API/frontend plumbing.",
    },
    solution: {
      id: "Menggunakan Laravel 12 + Inertia.js (React & TypeScript) agar routing tetap rapi di sisi server sementara UI interaktif berjalan mulus di browser, ditopang database MySQL lokal & seeder peran.",
      en: "Used Laravel 12 with Inertia.js (React + TypeScript) for server-driven routing and smooth client transitions, backed by a migrated and seeded MySQL database.",
    },
    highlights: {
      id: [
        "Stack modern: Laravel 12 (PHP 8.4), Inertia React + TypeScript, Tailwind CSS v4",
        "Database MySQL dengan migrasi tabel dan seeder akun Super Admin",
        "Dilengkapi komponen motion scroll, carousel event, dan halaman promosi",
      ],
      en: [
        "Modern stack: Laravel 12 (PHP 8.4), Inertia React + TypeScript, Tailwind CSS v4",
        "MySQL schema with structured migrations and Super Admin seeders",
        "Includes smooth scroll motion, event carousels, and organizer promotion flows",
      ],
    },
  },
  {
    id: "voluntara",
    title: {
      id: "Voluntara — Platform Aksi Relawan Jabodetabek",
      en: "Voluntara — Volunteering Platform for Jabodetabek",
    },
    shortDesc: {
      id: "Platform katalog kegiatan relawan sekali datang (Gratis & Paid Volunteer) dengan pencatatan kehadiran, ulasan & testimoni kurasi, dan sertifikat otomatis.",
      en: "Verified single-day volunteering catalog (free & transparent paid volunteer) featuring attendance tracking, curated testimonials, and automatic certificates.",
    },
    category: "web-db",
    categoryLabel: { id: "Web & Database", en: "Web & Database" },
    year: "2026",
    role: {
      id: "Full-Stack Web Developer",
      en: "Full-Stack Web Developer",
    },
    tech: ["Laravel", "Inertia.js", "React 19", "TypeScript", "Tailwind v4", "Framer Motion", "QR Code"],
    accent: "#16A34A",
    mockupType: "voluntara",
    imageUrl: "/images/projects/voluntara.jpg",
    imageFit: "cover-top",
    isPrivateRepo: true,
    demoUrl: "https://voluntara.tech",
    problem: {
      id: "Calon relawan sering kesulitan mencari aksi sosial sekali datang yang terverifikasi, transparan biayanya, dan jelas bukti kehadirannya.",
      en: "Volunteers often struggle to find verified one-day social activities with transparent costs and reliable attendance certification.",
    },
    solution: {
      id: "Membangun aplikasi Laravel + Inertia React (TypeScript) dengan katalog kegiatan, dashboard portofolio relawan, QR check-in, sertifikat otomatis, serta sistem kurasi ulasan & peta wilayah Indonesia.",
      en: "Built a Laravel + Inertia React (TypeScript) platform with activity discovery, volunteer portfolio dashboards, QR check-ins, auto-generated certificates, and curated regional reviews.",
    },
    highlights: {
      id: [
        "Katalog aksi relawan Jabodetabek & daring dengan fitur simpan kegiatan dan portofolio jam relawan",
        "Verifikasi sertifikat otomatis, QR Code presensi, serta filter peta wilayah Indonesia",
        "Panel kurasi testimoni admin (tayang, sematkan, atau tarik) dengan riwayat aktivitas",
      ],
      en: [
        "Activity catalog for Jabodetabek & online events with saved list and volunteer hours portfolio",
        "Automatic certificate verification, QR attendance, and interactive regional map filters",
        "Admin testimonial curation queue with pinning and activity audit logs",
      ],
    },
  },
  {
    id: "eventku",
    title: {
      id: "EventKu — Manajemen Event & Tiket QRIS",
      en: "EventKu — Event Management & QRIS Ticketing",
    },
    shortDesc: {
      id: "Aplikasi manajemen event tugas kuliah berbasis Laravel 10 & SQLite dengan pembayaran Midtrans QRIS sandbox, tiket QR check-in sekali pakai, dan sertifikat A4.",
      en: "University event management system built with Laravel 10 & SQLite featuring Midtrans QRIS sandbox payments, one-time QR check-in, and verifiable A4 certificates.",
    },
    category: "web-db",
    categoryLabel: { id: "Web & Database", en: "Web & Database" },
    year: "2026",
    role: {
      id: "Web & Database Developer",
      en: "Web & Database Developer",
    },
    tech: ["Laravel 10", "PHP 8.3", "Blade", "Tailwind CSS", "Alpine.js", "SQLite", "Midtrans QRIS"],
    accent: "#10B981",
    mockupType: "eventku",
    imageUrl: "/images/projects/eventku.png",
    imageFit: "cover-top",
    repoUrl: "https://github.com/RaflyArrasyud/EVENTKU",
    problem: {
      id: "Pendaftaran acara kampus, verifikasi bayar, absensi QR, dan cetak sertifikat peserta umumnya masih dikerjakan terpisah-pisah.",
      en: "Campus event sign-ups, payment checks, QR attendance, and certificate generation are usually handled in separate manual steps.",
    },
    solution: {
      id: "Menggabungkan semua alur dalam satu aplikasi Laravel 10 dengan 3 peran (peserta, organizer, admin), checkout Midtrans QRIS sandbox, tiket QR sekali scan, sertifikat A4 landscape dengan verifikasi publik, dan helpdesk polling.",
      en: "Combined the entire workflow in one Laravel 10 app with 3 user roles, Midtrans QRIS sandbox checkout, single-use QR tickets, publicly verifiable A4 landscape certificates, and an HTTP-polling helpdesk.",
    },
    highlights: {
      id: [
        "Katalog event dengan pencarian, filter kategori, dan pengurutan",
        "Pemesanan tiket + QRIS Midtrans sandbox beserta waktu transaksi WIB",
        "Check-in QR satu kali, sertifikat A4 landscape, dan verifikasi publik",
      ],
      en: [
        "Event catalog with search, category filter, and sorting",
        "Ticket booking with Midtrans QRIS sandbox and WIB transaction tracking",
        "One-time QR check-in, A4 landscape certificates, and public verification",
      ],
    },
  },
  {
    id: "loket23-recap",
    title: {
      id: "LOKET23 Depok — Rekap Workshop & Virtual Account",
      en: "LOKET23 Depok — Workshop & Virtual Account Recaps",
    },
    shortDesc: {
      id: "Pekerjaan operasional di Lembaga Pengembangan Universitas Gunadarma (Loket 23 Depok): rekap Virtual Account, rekap pembayaran workshop, pendataan peserta, dan admin Instagram.",
      en: "Operational role at Lembaga Pengembangan Universitas Gunadarma (Loket 23 Depok): Virtual Account recaps, workshop payment tracking, student participant records, and Instagram admin.",
    },
    category: "data-admin",
    categoryLabel: { id: "Data & Administrasi", en: "Data & Admin" },
    year: "2026",
    role: {
      id: "Admin Data & Operasional",
      en: "Operations & Data Admin",
    },
    tech: ["Microsoft Excel", "Google Sheets", "Data Validation", "Reporting", "Instagram Admin"],
    accent: "#06B6D4",
    mockupType: "loket23",
    imageUrl: "/images/projects/loket23-depok.jpg",
    imageFit: "cover-center",
    problem: {
      id: "Data pendaftaran kursus workshop dan bukti pembayaran Virtual Account mahasiswa harus dicocokkan dengan rapi setiap periode tanpa ada yang terlewat.",
      en: "Student workshop registrations and Virtual Account payment confirmations must be reconciled cleanly every batch without missing records.",
    },
    solution: {
      id: "Menjaga format rekap terstandar di Excel dan Google Sheets agar status pembayaran VA, daftar peserta kursus, dan informasi di Instagram selalu sinkron.",
      en: "Maintained standardized Excel and Google Sheets recaps so Virtual Account payments, course rosters, and Instagram announcements stay in sync.",
    },
    highlights: {
      id: [
        "Rekap rutin pembayaran Virtual Account dan biaya kursus workshop di Loket 23 Depok",
        "Pendataan mahasiswa peserta kursus yang rapi dan mudah dicek ulang",
        "Menangani publikasi dan pertanyaan peserta melalui akun Instagram LOKET23",
      ],
      en: [
        "Routine reconciliation of Virtual Account and workshop payments at Loket 23 Depok",
        "Clean, auditable student workshop registration records",
        "Handled announcements and participant inquiries on LOKET23's Instagram",
      ],
    },
  },
  {
    id: "mpl-spearman",
    title: {
      id: "Analisis Korelasi Spearman — MPL ID Season 17",
      en: "Spearman Correlation Analysis — MPL ID Season 17",
    },
    shortDesc: {
      id: "Analisis statistik di Microsoft Excel untuk menguji seberapa kuat hubungan ranking Regular Season terhadap hasil Playoff MPL Indonesia Season 17.",
      en: "Statistical analysis in Microsoft Excel testing how strongly Regular Season standings relate to Playoff finishes in MPL Indonesia Season 17.",
    },
    category: "data-admin",
    categoryLabel: { id: "Data Analysis", en: "Data Analysis" },
    year: "2026",
    role: {
      id: "Data Analyst",
      en: "Data Analyst",
    },
    tech: ["Microsoft Excel", "Spearman Correlation", "CORREL()", "Scatter Plot"],
    accent: "#8B5CF6",
    mockupType: "mpl",
    imageUrl: "/images/projects/mpl-s17.png",
    imageFit: "contain",
    repoUrl: "https://github.com/RaflyArrasyud/MPL-S17-Spearman-Correlation",
    problem: {
      id: "Menguji anggapan apakah tim peringkat atas di Regular Season MPL ID S17 otomatis unggul saat masuk babak eliminasi Playoff.",
      en: "Testing whether top Regular Season teams in MPL ID S17 actually translate their rank into Playoff championship finishes.",
    },
    solution: {
      id: "Mengambil data 6 tim playoff dari Liquipedia, menghitung selisih rank (d & d²), membandingkan rumus Spearman manual dengan CORREL() di Excel, lalu memetakan hasilnya ke Scatter Plot.",
      en: "Gathered 6-team Liquipedia rankings, computed d and d² values, cross-checked the manual Spearman formula against Excel's CORREL(), and plotted the relationship on a Scatter Plot.",
    },
    highlights: {
      id: [
        "Spearman manual ρ = 0.16 dan Excel CORREL() = 0.14 (hubungan positif sangat lemah)",
        "ONIC finis #1 Regular Season namun #2 Playoff; Bigetron #4 namun juara #1 Playoff",
        "Workbook Excel (.xlsx) dan grafik scatter plot tersedia lengkap di GitHub",
      ],
      en: [
        "Manual Spearman ρ = 0.16 and Excel CORREL() = 0.14 (very weak positive correlation)",
        "ONIC finished #1 Regular Season (#2 Playoff), while Bigetron went from #4 to #1 champion",
        "Full Excel workbook (.xlsx) and scatter plot chart published on GitHub",
      ],
    },
  },
];
