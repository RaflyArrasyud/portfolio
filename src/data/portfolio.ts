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
  mockupType: "anyrun" | "eventku" | "mpl" | "tokokue" | "loket23" | "portfolio";
  imageUrl?: string;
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
      id: "Problem Solver. Web & Data Specialist.",
      en: "Problem Solver. Web & Data Specialist.",
    },
    stats: [
      {
        label: { id: "PENDIDIKAN", en: "STUDYING" },
        value: { id: "S1 Sistem Informasi", en: "B.Sc. Info Systems" },
      },
      {
        label: { id: "PROYEK NYATA", en: "BUILT PROJECTS" },
        value: { id: "6+ Web & Data", en: "6+ Web & Data" },
      },
      {
        label: { id: "SERTIFIKASI", en: "CERTIFIED" },
        value: { id: "BNSP Office Admin", en: "BNSP Office Admin" },
      },
    ],
    bioParagraph1: {
      id: "Saya adalah lulusan SMK Negeri 15 Jakarta jurusan Otomatisasi Tata Kelola Perkantoran (rata-rata rapor 83.29) dan saat ini menempuh pendidikan S-1 Sistem Informasi di Universitas Gunadarma. Saya memadukan fondasi administrasi perkantoran tersertifikasi BNSP dengan pengembangan aplikasi web full-stack.",
      en: "I am an Office Administration graduate from SMK Negeri 15 Jakarta and currently pursuing a Bachelor's degree in Information Systems at Universitas Gunadarma. I bridge BNSP-certified structured office administration with hands-on full-stack web development and data analysis.",
    },
    bioParagraph2: {
      id: "Saat ini saya aktif di Lembaga Pengembangan Universitas Gunadarma (LOKET23) mengelola rekapan pembayaran Virtual Account, pendataan peserta workshop, serta membangun aplikasi web & database menggunakan Laravel, React, Next.js, PHP, MySQL, dan Oracle SQL, sekaligus melakukan analisis data statistik menggunakan Excel.",
      en: "Currently active at Lembaga Pengembangan Universitas Gunadarma (LOKET23) managing Virtual Account payment recaps and workshop participant databases—while building full-stack web apps and relational databases with Laravel, React, Next.js, PHP, MySQL, and Oracle SQL, plus statistical data analysis in Excel.",
    },
    resumePrompt: {
      id: "Ingin tahu lebih lengkap soal pengalaman & riwayat saya?",
      en: "Want to know more about my experience & background?",
    },
    resumeLink: {
      id: "Lihat / Unduh CV saya",
      en: "Check out my resume",
    },
    currentlyLabel: { id: "SAAT INI", en: "CURRENTLY" },
    currently: [
      {
        label: { id: "Membangun", en: "Building" },
        text: {
          id: "Platform web Laravel, React, Next.js & MySQL",
          en: "Full-stack Laravel, React, Next.js & MySQL apps",
        },
        icon: "code",
      },
      {
        label: { id: "Mengelola", en: "Managing" },
        text: {
          id: "Rekap VA & data peserta di LOKET23 Gunadarma",
          en: "VA recaps & participant data at LOKET23 Gunadarma",
        },
        icon: "database",
      },
      {
        label: { id: "Menganalisis", en: "Analyzing" },
        text: {
          id: "Analisis statistik, korelasi & visualisasi data",
          en: "Statistical analysis, correlation & data visuals",
        },
        icon: "chart",
      },
    ],
    experienceTitle: {
      id: "Pengalaman & Pendidikan Singkat",
      en: "Quick Experience & Education",
    },
    timeline: [
      {
        period: "2026 — Now",
        role: {
          id: "Admin & Pengelola Data — LOKET23",
          en: "Admin & Data Coordinator — LOKET23",
        },
        org: "Lembaga Pengembangan Universitas Gunadarma",
        desc: {
          id: "Mengelola rekapan Virtual Account, rekapan pembayaran workshop, pendataan ratusan mahasiswa peserta kursus, serta admin Instagram resmi.",
          en: "Managing Virtual Account & workshop payment recaps, structured student participant databases, and official Instagram administration.",
        },
      },
      {
        period: "2024 — Now",
        role: {
          id: "Mahasiswa S-1 Sistem Informasi",
          en: "Undergraduate — Information Systems",
        },
        org: "Universitas Gunadarma",
        desc: {
          id: "Membangun proyek full-stack Laravel/React, perancangan database (MySQL, Oracle SQL, SQLite), dan studi analisis data statistik.",
          en: "Building full-stack Laravel/React systems, relational databases (MySQL, Oracle SQL, SQLite), and statistical data analysis projects.",
        },
      },
      {
        period: "Jan — Mar 2022",
        role: {
          id: "Praktik Kerja Lapangan (Copywriter & Reporting)",
          en: "Internship (Copywriter & Weekly Reporting)",
        },
        org: "Mandiri Digital Universe",
        desc: {
          id: "Menulis naskah konten media digital (Spotify) secara berkala dan menyusun laporan evaluasi mingguan dalam bentuk presentasi.",
          en: "Authored regular digital media content scripts (Spotify) and compiled structured weekly presentation reports.",
        },
      },
    ],
  },
  capabilities: {
    eyebrow: { id: "KAPABILITAS SAYA", en: "MY CAPABILITIES" },
    headline: { id: "Yang Bisa Saya Lakukan", en: "What I Can Do" },
    subtitle: {
      id: "Saya memadukan pengembangan web full-stack, perancangan database relasional, analisis data, dan ketelitian administrasi untuk membangun solusi digital yang siap pakai.",
      en: "I combine full-stack web development, relational database architecture, statistical data analysis, and structured administration to build reliable digital solutions.",
    },
    cards: [
      {
        number: "01",
        kicker: { id: "WEB & DATABASE", en: "WEB & DATABASE" },
        title: {
          id: "Pengembangan Web & Manajemen Database",
          en: "Full-Stack Web & Database Systems",
        },
        description: {
          id: "Membangun aplikasi web end-to-end (event platform, ticketing QRIS, toko online real-time) serta merancang skema database relasional MySQL, Oracle SQL, dan SQLite yang terstruktur.",
          en: "Building end-to-end web applications (event platforms, QRIS ticketing, real-time storefronts) alongside clean, normalized MySQL, Oracle SQL, and SQLite relational schemas.",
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
          id: "Analisis Data & Administrasi Digital",
          en: "Data Analysis & Digital Administration",
        },
        description: {
          id: "Melakukan analisis korelasi statistik, pembersihan & validasi data transaksi, rekapan pembayaran Virtual Account, pengarsipan dokumen terstandar BNSP, serta pelaporan berkala.",
          en: "Performing statistical correlation analysis, transaction data validation, Virtual Account payment recaps, BNSP-standard digital archiving, and executive reporting.",
        },
        tags: [
          "Statistical Analysis",
          "Spearman Correlation",
          "Microsoft Excel",
          "Data Visualization",
          "Google Workspace",
          "Virtual Account Recap",
          "Document Archiving",
          "Office Administration",
          "Weekly Reporting",
        ],
      },
    ],
  },
  work: {
    eyebrow: { id: "KARYA PILIHAN", en: "SELECTED WORK" },
    headline: { id: "Galeri Proyek", en: "Work Gallery" },
    subtitle: {
      id: "Proyek nyata yang saya bangun di GitHub dan kelola langsung—mencakup aplikasi web full-stack, database, analisis data statistik, dan operasional.",
      en: "Real projects I've built on GitHub and managed in production—spanning full-stack web apps, databases, statistical data analysis, and operations.",
    },
    viewMore: { id: "Lihat Semua Proyek", en: "View All Projects" },
    viewLess: { id: "Mode Carousel 3D", en: "3D Carousel View" },
    viewProject: { id: "Lihat Detail Proyek", en: "View Project" },
    filters: {
      all: { id: "Semua", en: "All" },
      "web-db": { id: "Web & Database", en: "Web & Database" },
      "data-admin": { id: "Data & Administrasi", en: "Data & Admin" },
    },
    modal: {
      problem: { id: "Tantangan", en: "Challenge" },
      solution: { id: "Solusi & Pendekatan", en: "Solution & Approach" },
      highlights: { id: "Poin Utama", en: "Key Highlights" },
      techStack: { id: "Teknologi & Tools", en: "Tech & Tools" },
      github: { id: "Lihat Kode di GitHub", en: "View Code on GitHub" },
      githubProfile: { id: "Lihat Profil GitHub", en: "Visit GitHub Profile" },
      privateRepo: { id: "Repo Privat (Studi Kasus)", en: "Private Repo (Case Study)" },
      demo: { id: "Live Demo", en: "Live Demo" },
      close: { id: "Tutup", en: "Close" },
    },
  },
  contactModal: {
    eyebrow: { id: "MARI BERKOLABORASI", en: "LET'S CONNECT" },
    title: { id: "Hubungi Rafly Arrasyid", en: "Get in Touch with Rafly" },
    subtitle: {
      id: "Terbuka untuk peluang magang, freelance, proyek web & database, maupun posisi data analyst dan administrasi.",
      en: "Open for internships, freelance projects, web & database development, as well as data analyst and administration roles.",
    },
    tabQuick: { id: "Kontak Cepat", en: "Quick Links" },
    tabForm: { id: "Kirim Pesan", en: "Send Message" },
    emailLabel: { id: "Kirim Email Langsung", en: "Send Direct Email" },
    waLabel: { id: "Chat via WhatsApp", en: "Chat on WhatsApp" },
    linkedinLabel: { id: "Kunjungi LinkedIn", en: "Connect on LinkedIn" },
    githubLabel: {
      id: "Kunjungi GitHub (@RaflyArrasyud)",
      en: "Visit GitHub (@RaflyArrasyud)",
    },
    cvLabel: { id: "Unduh CV (PDF)", en: "Download Resume (PDF)" },
    copyEmail: { id: "Salin Email", en: "Copy Email" },
    copied: { id: "Tersalin!", en: "Copied!" },
    form: {
      nameLabel: { id: "Nama Anda", en: "Your Name" },
      namePlaceholder: { id: "Contoh: Budi Santoso / HRD", en: "e.g., Alex Morgan / Recruiter" },
      emailLabel: { id: "Email Anda", en: "Your Email" },
      emailPlaceholder: { id: "nama@perusahaan.com", en: "name@company.com" },
      messageLabel: { id: "Pesan", en: "Message" },
      messagePlaceholder: {
        id: "Ceritakan singkat proyek, posisi magang, atau kebutuhan kolaborasi Anda...",
        en: "Tell me briefly about your project, internship, or collaboration opportunity...",
      },
      sendEmailBtn: { id: "Kirim via Email", en: "Send via Email" },
      sendWaBtn: { id: "Kirim via WhatsApp", en: "Send via WhatsApp" },
      successMsg: {
        id: "Pesan siap dikirim! Aplikasi pesan Anda akan terbuka secara otomatis.",
        en: "Message ready! Your messaging app will open automatically.",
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
    id: "detail",
    tag: "01 / TRAIT",
    title: { id: "Detail-Oriented", en: "Detail-Oriented" },
    description: {
      id: "Teliti dalam validasi data, rekapan pembayaran Virtual Account, dan konsistensi struktur database.",
      en: "Meticulous in validating operational data, Virtual Account recaps, and database integrity.",
    },
    accent: "from-blue-500/20 to-cyan-500/10",
  },
  {
    id: "structured",
    tag: "02 / TRAIT",
    title: { id: "Terstruktur & Rapi", en: "Structured Thinker" },
    description: {
      id: "Berbekal sertifikasi BNSP Administrasi Perkantoran untuk pengarsipan dan alur kerja yang sistematis.",
      en: "Backed by BNSP Office Administration certification for systematic workflows and clean archiving.",
    },
    accent: "from-emerald-500/20 to-teal-500/10",
  },
  {
    id: "data-driven",
    tag: "03 / TRAIT",
    title: { id: "Berbasis Data", en: "Data-Driven" },
    description: {
      id: "Mengubah dataset mentah dan data operasional menjadi analisis statistik serta insight yang jelas.",
      en: "Turning raw datasets and operational records into statistical analysis and clear insights.",
    },
    accent: "from-violet-500/20 to-indigo-500/10",
  },
  {
    id: "adaptable",
    tag: "04 / TRAIT",
    title: { id: "Full-Stack Builder", en: "Full-Stack Builder" },
    description: {
      id: "Terus berkembang membangun aplikasi nyata dari Laravel + MySQL hingga React, Next.js, dan analitik.",
      en: "Continuously shipping real-world apps from Laravel + MySQL to React, Next.js, and analytics.",
    },
    accent: "from-amber-500/20 to-orange-500/10",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "anyrun-id",
    title: {
      id: "ANYRUN.id — Event Discovery & Ecosystem Platform",
      en: "ANYRUN.id — Event Discovery & Ecosystem Platform",
    },
    shortDesc: {
      id: "Platform full-stack penemuan, promosi, dan ekosistem event berbasis Laravel 12, Inertia.js (React + TypeScript), Tailwind CSS v4, dan MySQL.",
      en: "Full-stack event discovery, promotion, and ecosystem platform built with Laravel 12, Inertia.js (React + TypeScript), Tailwind CSS v4, and MySQL.",
    },
    category: "web-db",
    categoryLabel: { id: "Full-Stack & Database", en: "Full-Stack & Database" },
    year: "2026",
    role: {
      id: "Full-Stack Web Developer",
      en: "Full-Stack Web Developer",
    },
    tech: ["Laravel 12", "Inertia React", "TypeScript", "Tailwind v4", "MySQL", "PHP 8.4"],
    accent: "#3B82F6",
    mockupType: "anyrun",
    isPrivateRepo: true,
    problem: {
      id: "Penyelenggara event dan peserta membutuhkan satu platform terpadu dengan performa SPA modern, manajemen multi-role, dan struktur database relasional yang rapi.",
      en: "Event organizers and attendees needed a unified platform combining SPA-like responsiveness, multi-role management, and a scalable relational database.",
    },
    solution: {
      id: "Membangun arsitektur modern menggunakan Laravel 12 sebagai backend API/routing, Inertia.js dengan React + TypeScript di frontend, serta database MySQL terstruktur lengkap dengan seeder peran Super Admin.",
      en: "Engineered a modern stack pairing Laravel 12 backend services with Inertia.js (React + TypeScript) on the frontend and a structured MySQL schema with role-based access.",
    },
    highlights: {
      id: [
        "Arsitektur full-stack Laravel 12 + Inertia React + TypeScript + Tailwind v4",
        "Manajemen database relasional MySQL dengan migrasi & seeder terstruktur",
        "Dirancang untuk katalog penemuan event, promosi, dan ekosistem komunitas",
      ],
      en: [
        "Modern Laravel 12 + Inertia React + TypeScript + Tailwind v4 architecture",
        "Structured MySQL relational schema with clean migrations and seeders",
        "Built for event discovery, promotion, and multi-role ecosystem management",
      ],
    },
  },
  {
    id: "eventku",
    title: {
      id: "EventKu — Sistem Manajemen Event & Tiket QRIS",
      en: "EventKu — Event Management & QRIS Ticketing System",
    },
    shortDesc: {
      id: "Aplikasi manajemen event lengkap berbasis Laravel 10 & SQLite dengan pemesanan tiket, integrasi Midtrans QRIS sandbox, check-in QR, dan sertifikat A4 terverifikasi.",
      en: "Complete Laravel 10 & SQLite event management system featuring Midtrans QRIS sandbox ticketing, one-time QR check-in, A4 certificate generation, and role dashboards.",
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
    repoUrl: "https://github.com/RaflyArrasyud/EVENTKU",
    problem: {
      id: "Pengelolaan pendaftaran event, verifikasi pembayaran, check-in kehadiran, dan penerbitan sertifikat peserta sering terpisah di banyak tools manual.",
      en: "Event registration, payment verification, attendance check-in, and certificate issuance are often fragmented across disconnected manual tools.",
    },
    solution: {
      id: "Membangun sistem terintegrasi dengan 3 peran (Peserta, Organizer, Admin), pembayaran Midtrans QRIS sandbox, tiket QR sekali pakai, generator sertifikat A4 landscape dengan verifikasi publik, dan helpdesk polling.",
      en: "Built an all-in-one system with 3 roles (Attendee, Organizer, Admin), Midtrans QRIS sandbox checkout, single-use QR check-in tickets, verifiable A4 certificates, and a responsive dark/light helpdesk.",
    },
    highlights: {
      id: [
        "Katalog event lengkap dengan pencarian, filter kategori, dan pengurutan",
        "Integrasi pembayaran QRIS Midtrans sandbox + detail transaksi WIB",
        "Tiket QR check-in satu kali & sertifikat A4 landscape dengan link verifikasi publik",
      ],
      en: [
        "Full event catalog with search, category filtering, and sorting",
        "Midtrans QRIS sandbox payment flow with transaction timestamps & ticket expiry",
        "Single-use QR check-in tickets & publicly verifiable A4 landscape certificates",
      ],
    },
  },
  {
    id: "mpl-spearman",
    title: {
      id: "Analisis Korelasi Spearman — MPL Indonesia Season 17",
      en: "Spearman Correlation Analysis — MPL Indonesia Season 17",
    },
    shortDesc: {
      id: "Studi analisis data statistik di Microsoft Excel untuk mengukur hubungan peringkat Regular Season terhadap hasil Playoff MPL ID S17 menggunakan Spearman Rank Correlation.",
      en: "Statistical data analysis in Microsoft Excel measuring the correlation between Regular Season standings and Playoff outcomes in MPL Indonesia Season 17 via Spearman Rank Correlation.",
    },
    category: "data-admin",
    categoryLabel: { id: "Data Analysis", en: "Data Analysis" },
    year: "2026",
    role: {
      id: "Data Analyst",
      en: "Data Analyst",
    },
    tech: ["Microsoft Excel", "Spearman Correlation", "CORREL()", "Scatter Plot", "Statistics"],
    accent: "#8B5CF6",
    mockupType: "mpl",
    imageUrl: "/images/projects/mpl-s17.png",
    repoUrl: "https://github.com/RaflyArrasyud/MPL-S17-Spearman-Correlation",
    problem: {
      id: "Apakah dominasi tim pada fase Regular Season MPL Indonesia Season 17 (seperti ONIC di peringkat #1) benar-benar menjamin kesuksesan di babak Playoff eliminasi?",
      en: "Does Regular Season dominance in MPL Indonesia Season 17 (e.g., ONIC finishing #1) strongly predict championship success in elimination Playoffs?",
    },
    solution: {
      id: "Mengumpulkan dataset 6 tim playoff dari Liquipedia, menghitung selisih ranking (d & d²), membandingkan rumus manual Spearman ρ = 1 - 6Σd²/(n(n²-1)) dengan fungsi CORREL() Excel, dan memvisualisasikannya dalam Scatter Plot.",
      en: "Collected 6-team playoff data from Liquipedia, computed rank differences (d & d²), cross-checked the manual Spearman formula against Excel's CORREL() function, and visualized findings via Scatter Plot.",
    },
    highlights: {
      id: [
        "Hasil Spearman manual ρ = 0.16 dan Excel CORREL() = 0.14 (korelasi positif sangat lemah)",
        "Insight: Bigetron finis #4 di Regular Season namun berhasil menjadi juara #1 Playoff",
        "File workbook Excel (.xlsx) & visualisasi scatter plot terdokumentasi rapi di GitHub",
      ],
      en: [
        "Manual Spearman ρ = 0.16 and Excel CORREL() = 0.14 (very weak positive correlation)",
        "Key insight: Bigetron placed #4 in Regular Season yet won #1 in Playoffs",
        "Complete Excel workbook (.xlsx) and scatter plot visualization published on GitHub",
      ],
    },
  },
  {
    id: "toko-kue-ibu-shinta",
    title: {
      id: "Toko Kue Ibu Shinta — Web Pemesanan Real-Time",
      en: "Toko Kue Ibu Shinta — Real-Time Bakery Order App",
    },
    shortDesc: {
      id: "Aplikasi web toko kue full-stack (frontend React 19 + Vite + Tailwind CSS & backend Node.js) dilengkapi Firebase, komunikasi real-time Socket.io, dan QR Code.",
      en: "Full-stack bakery storefront (React 19 + Vite + Tailwind CSS frontend & backend service) integrating Firebase, Socket.io real-time updates, and QR Code generation.",
    },
    category: "web-db",
    categoryLabel: { id: "Web Development", en: "Web Development" },
    year: "2026",
    role: {
      id: "Full-Stack Developer",
      en: "Full-Stack Developer",
    },
    tech: ["React 19", "Vite", "Tailwind CSS", "Firebase", "Socket.io", "QR Code"],
    accent: "#F59E0B",
    mockupType: "tokokue",
    repoUrl: "https://github.com/RaflyArrasyud/TOKO-KUE-IBU-SHINTA",
    problem: {
      id: "UMKM kuliner membutuhkan katalog produk digital yang menarik dengan pembaruan status pesanan secara langsung (real-time) tanpa harus cek manual terus-menerus.",
      en: "Local bakery businesses need a responsive digital storefront with real-time order status updates instead of purely manual chat tracking.",
    },
    solution: {
      id: "Memisahkan arsitektur frontend React 19 + Tailwind CSS dan backend API dengan dukungan Firebase, Socket.io untuk sinkronisasi pesanan real-time, serta QR Code transaksi.",
      en: "Built a decoupled React 19 + Tailwind CSS frontend and backend server leveraging Firebase, Socket.io for live order updates, and QR Code order identifiers.",
    },
    highlights: {
      id: [
        "Frontend modern berbasis React 19, React Router v7, Vite, dan Tailwind CSS",
        "Sinkronisasi status real-time menggunakan Socket.io dan integrasi Firebase",
        "Pembuatan QR Code otomatis untuk memudahkan verifikasi pesanan pelanggan",
      ],
      en: [
        "Modern React 19, React Router v7, Vite, and Tailwind CSS storefront",
        "Real-time synchronization powered by Socket.io and Firebase backend integration",
        "Automated QR Code rendering for streamlined customer order verification",
      ],
    },
  },
  {
    id: "loket23-recap",
    title: {
      id: "LOKET23 — Sistem Rekap Workshop & Virtual Account",
      en: "LOKET23 — Workshop & Virtual Account Recap Workflow",
    },
    shortDesc: {
      id: "Pengelolaan data operasional harian di Lembaga Pengembangan Universitas Gunadarma: pendataan mahasiswa peserta kursus workshop, rekapan Virtual Account, dan admin Instagram.",
      en: "Daily operational data workflow at Lembaga Pengembangan Universitas Gunadarma: student workshop participant tracking, Virtual Account payment recaps, and Instagram admin.",
    },
    category: "data-admin",
    categoryLabel: { id: "Data & Administrasi", en: "Data & Admin" },
    year: "2026",
    role: {
      id: "Admin Data & Operasional",
      en: "Data & Operations Admin",
    },
    tech: ["Microsoft Excel", "Google Sheets", "Data Validation", "MySQL", "Reporting"],
    accent: "#06B6D4",
    mockupType: "loket23",
    problem: {
      id: "Tingginya volume pendaftaran mahasiswa dan transaksi pembayaran Virtual Account membutuhkan pencocokan data yang cepat, bebas duplikasi, dan mudah diaudit.",
      en: "High volumes of student workshop registrations and Virtual Account payments required fast, duplicate-free reconciliation and audit-ready summaries.",
    },
    solution: {
      id: "Menyusun format pendataan terstandarisasi dengan validasi otomatis untuk mencocokkan status pembayaran VA, daftar peserta kursus, dan rekap keuangan per batch workshop.",
      en: "Established standardized tracking sheets with validation rules to reconcile VA payment statuses, participant rosters, and per-batch financial summaries.",
    },
    highlights: {
      id: [
        "Rekapan Virtual Account & pembayaran workshop tersusun rapi per periode",
        "Pendataan mahasiswa peserta kursus workshop dengan status verifikasi akurat",
        "Mengelola publikasi informasi & komunikasi peserta di Instagram LOKET23",
      ],
      en: [
        "Organized Virtual Account and workshop payment recaps per batch",
        "Structured tracking of student course participants with accurate verification status",
        "Managed announcements and participant support via official Instagram",
      ],
    },
  },
  {
    id: "personal-web-portfolio",
    title: {
      id: "Interactive Bilingual Portfolio (Next.js & Tailwind)",
      en: "Interactive Bilingual Portfolio (Next.js & Tailwind)",
    },
    shortDesc: {
      id: "Website portofolio interaktif dengan 3D Hanging Lanyard ID Card, Dual Theme (Light/Dark), bilingual ID/EN, 3D Coverflow Carousel, dan optimasi mobile.",
      en: "Interactive personal portfolio featuring a 3D Hanging Lanyard ID Card, Light/Dark theme switching, ID/EN bilingual toggle, 3D Coverflow Carousel, and mobile optimization.",
    },
    category: "web-db",
    categoryLabel: { id: "Web Development", en: "Web Development" },
    year: "2026",
    role: {
      id: "Web Developer",
      en: "Web Developer",
    },
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    accent: "#6366F1",
    mockupType: "portfolio",
    repoUrl: "https://github.com/RaflyArrasyud/portfolio",
    problem: {
      id: "Membutuhkan platform personal yang mampu menampilkan keahlian lintas bidang (Web Dev, Database, Data Analyst, Administrasi) secara ringkas dan modern.",
      en: "Needed a unified personal showcase highlighting cross-disciplinary skills across Web Dev, Databases, Data Analytics, and Administration.",
    },
    solution: {
      id: "Membangun aplikasi Next.js App Router dengan komponen fisika 3D Lanyard Framer Motion, Open Graph preview otomatis, serta dukungan ganti bahasa ID/EN instan.",
      en: "Built a Next.js App Router application featuring Framer Motion 3D lanyard physics, automated Open Graph cards, and instant ID/EN language switching.",
    },
    highlights: {
      id: [
        "Interactive 3D Hanging Lanyard ID Card dengan drag physics & flip depan-belakang",
        "Dual Theme (Light & Dark Mode) + Bilingual penuh Indonesia & Inggris",
        "Responsif penuh di desktop maupun smartphone (swipe gesture di Work Gallery)",
      ],
      en: [
        "Interactive 3D Hanging Lanyard ID Card with spring drag physics & 3D flip",
        "Smooth Light & Dark Mode + full Indonesian & English bilingual support",
        "Mobile-first responsive design with touch swipe gestures in Work Gallery",
      ],
    },
  },
];
