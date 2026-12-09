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
  mockupType: "loket23" | "database" | "analytics" | "archive" | "portfolio";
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
        label: { id: "FOKUS UTAMA", en: "CORE FOCUS" },
        value: { id: "Web, DB & Data", en: "Web, DB & Data" },
      },
      {
        label: { id: "SERTIFIKASI", en: "CERTIFIED" },
        value: { id: "BNSP Admin", en: "BNSP Office Admin" },
      },
    ],
    bioParagraph1: {
      id: "Saya adalah lulusan SMK Negeri 15 Jakarta jurusan Otomatisasi Tata Kelola Perkantoran dan saat ini menempuh pendidikan S-1 Sistem Informasi di Universitas Gunadarma. Saya memiliki fondasi kuat di bidang administrasi perkantoran, pengarsipan dokumen, serta pengelolaan data yang terstruktur.",
      en: "I am an Office Administration graduate from SMK Negeri 15 Jakarta and currently pursuing a Bachelor's degree in Information Systems at Universitas Gunadarma. I combine a strong foundation in structured office administration and document archiving with hands-on technical growth in IT.",
    },
    bioParagraph2: {
      id: "Saat ini saya aktif di Lembaga Pengembangan Universitas Gunadarma (LOKET23) mengelola rekapan pembayaran Virtual Account, pendataan peserta workshop, serta mendalami pengembangan web, analisis data, dan manajemen database menggunakan MySQL, Oracle SQL, dan PHP.",
      en: "Currently active at Lembaga Pengembangan Universitas Gunadarma (LOKET23) handling Virtual Account payment recaps, workshop participant databases, and social media administration—while deepening my expertise in Web Development, Data Analysis, and relational databases with MySQL, Oracle SQL, and PHP.",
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
          id: "Sistem web & database (PHP, SQL, Next.js)",
          en: "Web & database systems (PHP, SQL, Next.js)",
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
        label: { id: "Mendalami", en: "Learning" },
        text: {
          id: "Data Analytics & Arsitektur Database",
          en: "Data Analytics & Database Architecture",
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
          id: "Rekapan Virtual Account, rekapan pembayaran workshop, pendataan peserta kursus, & admin Instagram.",
          en: "Virtual Account & workshop payment recaps, course participant data tracking, & Instagram admin.",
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
          id: "Fokus pada pengembangan sistem web, manajemen basis data (MySQL, Oracle SQL), dan analisis data.",
          en: "Focused on web information systems, relational database management (MySQL, Oracle SQL), and data analysis.",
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
          id: "Menulis naskah konten media digital (Spotify) dan menyusun laporan mingguan berbentuk presentasi.",
          en: "Wrote scripts for digital media content (Spotify) and prepared structured weekly presentation reports.",
        },
      },
    ],
  },
  capabilities: {
    eyebrow: { id: "KAPABILITAS SAYA", en: "MY CAPABILITIES" },
    headline: { id: "Yang Bisa Saya Lakukan", en: "What I Can Do" },
    subtitle: {
      id: "Saya memadukan ketelitian administrasi, perancangan database, dan pengembangan web untuk membangun sistem serta laporan data yang rapi dan akurat.",
      en: "I combine structured administration, relational database design, and web development to build reliable systems and clean, actionable data workflows.",
    },
    cards: [
      {
        number: "01",
        kicker: { id: "WEB & DATABASE", en: "WEB & DATABASE" },
        title: {
          id: "Pengembangan Web & Manajemen Database",
          en: "Web Development & Database Systems",
        },
        description: {
          id: "Membangun aplikasi web fungsional, sistem CRUD, serta merancang struktur database relasional yang terorganisir, aman, dan mudah di-query untuk mendukung kebutuhan operasional.",
          en: "Building functional web applications, CRUD systems, and well-structured relational database schemas that keep operational data organized, accurate, and easy to query.",
        },
        tags: [
          "Web Development",
          "MySQL",
          "Oracle SQL",
          "PHP",
          "Database Design",
          "ERD & Normalization",
          "SQL Querying",
          "Next.js & React",
          "HTML / CSS / JS",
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
          id: "Mengolah dan memvalidasi data transaksi, menyusun rekapan pembayaran maupun laporan berkala, mengarsipkan dokumen secara sistematis, serta menjaga alur kerja tim tetap efisien.",
          en: "Cleaning and validating operational records, compiling payment & workshop recaps, organizing digital archives, and producing clear analytical reports for daily operations.",
        },
        tags: [
          "Data Recap & Validation",
          "Data Analysis",
          "Microsoft Excel",
          "Microsoft Word & PPT",
          "Google Sheets & Docs",
          "Virtual Account Recap",
          "Document Archiving",
          "Office Administration",
          "Social Media Admin",
        ],
      },
    ],
  },
  work: {
    eyebrow: { id: "KARYA PILIHAN", en: "SELECTED WORK" },
    headline: { id: "Galeri Proyek", en: "Work Gallery" },
    subtitle: {
      id: "Kumpulan sistem web, rancangan database, dan alur kerja data & administrasi yang saya bangun dan kelola.",
      en: "A collection of web systems, database architectures, and data & administration workflows I've built and managed.",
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
      github: { id: "Lihat GitHub Saya", en: "View My GitHub" },
      demo: { id: "Live Demo", en: "Live Demo" },
      close: { id: "Tutup", en: "Close" },
    },
  },
  contactModal: {
    eyebrow: { id: "MARI BERKOLABORASI", en: "LET'S CONNECT" },
    title: { id: "Hubungi Rafly Arrasyid", en: "Get in Touch with Rafly" },
    subtitle: {
      id: "Terbuka untuk peluang magang, freelance, proyek web & database, maupun posisi administrasi dan data analyst.",
      en: "Open for internships, freelance projects, web & database development, as well as data analyst and administration roles.",
    },
    emailLabel: { id: "Kirim Email Langsung", en: "Send Direct Email" },
    waLabel: { id: "Chat via WhatsApp", en: "Chat on WhatsApp" },
    linkedinLabel: { id: "Kunjungi LinkedIn", en: "Connect on LinkedIn" },
    githubLabel: { id: "Kunjungi GitHub (@RaflyArrasyud)", en: "Visit GitHub (@RaflyArrasyud)" },
    cvLabel: { id: "Unduh CV (PDF)", en: "Download Resume (PDF)" },
    copyEmail: { id: "Salin Email", en: "Copy Email" },
    copied: { id: "Tersalin!", en: "Copied!" },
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
      id: "Teliti dalam validasi data, rekapan pembayaran Virtual Account, dan konsistensi struktur tabel.",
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
      id: "Mengubah data mentah peserta & transaksi menjadi ringkasan laporan yang mudah dipahami.",
      en: "Turning raw participant and transaction records into clear, decision-ready summaries.",
    },
    accent: "from-violet-500/20 to-indigo-500/10",
  },
  {
    id: "adaptable",
    tag: "04 / TRAIT",
    title: { id: "Cepat Beradaptasi", en: "Fast Learner" },
    description: {
      id: "Terus berkembang dari administrasi perkantoran menuju web development, SQL, dan data analytics.",
      en: "Continuously bridging office administration with modern web development, SQL, and analytics.",
    },
    accent: "from-amber-500/20 to-orange-500/10",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "loket23-recap",
    title: {
      id: "LOKET23 — Sistem Rekap Workshop & Virtual Account",
      en: "LOKET23 — Workshop & Virtual Account Recap Workflow",
    },
    shortDesc: {
      id: "Sistem pendataan mahasiswa peserta kursus workshop, rekonsiliasi pembayaran Virtual Account, dan pelaporan terstruktur di Lembaga Pengembangan Universitas Gunadarma.",
      en: "Structured participant tracking, Virtual Account payment reconciliation, and workshop reporting workflow at Lembaga Pengembangan Universitas Gunadarma.",
    },
    category: "data-admin",
    categoryLabel: { id: "Data & Administrasi", en: "Data & Admin" },
    year: "2026",
    role: {
      id: "Admin Data & Operasional",
      en: "Data & Operations Admin",
    },
    tech: ["Microsoft Excel", "Google Sheets", "Data Validation", "MySQL", "Reporting"],
    accent: "#3B82F6",
    mockupType: "loket23",
    problem: {
      id: "Tingginya volume pendaftaran mahasiswa dan transaksi pembayaran Virtual Account membutuhkan pencocokan data yang cepat, bebas duplikasi, dan mudah diaudit.",
      en: "High volumes of student workshop registrations and Virtual Account payments required fast, duplicate-free reconciliation and audit-ready summaries.",
    },
    solution: {
      id: "Menyusun format pendataan terstandarisasi dengan validasi otomatis untuk mencocokkan status pembayaran VA, daftar hadir peserta kursus, dan rekap keuangan per batch workshop.",
      en: "Established standardized tracking sheets with automated lookup & validation rules to reconcile VA payment statuses, participant rosters, and per-batch financial summaries.",
    },
    highlights: {
      id: [
        "Rekapan Virtual Account & pembayaran workshop tersusun rapi per periode",
        "Pendataan ratusan mahasiswa peserta kursus dengan status verifikasi jelas",
        "Mendukung komunikasi peserta & publikasi informasi melalui Instagram resmi",
      ],
      en: [
        "Organized Virtual Account and workshop payment recaps per batch",
        "Structured tracking of student course participants with clear verification status",
        "Supported participant communication and announcements via official Instagram",
      ],
    },
  },
  {
    id: "sql-academic-db",
    title: {
      id: "Sistem Informasi & Database Relasional Akademik",
      en: "Relational Academic & Operations Database System",
    },
    shortDesc: {
      id: "Perancangan skema database ternormalisasi (ERD) menggunakan MySQL & Oracle SQL yang terhubung dengan antarmuka web PHP untuk manajemen data transaksi dan pengguna.",
      en: "Normalized relational database schema (ERD) built with MySQL & Oracle SQL, paired with a PHP web interface for managing operational records and queries.",
    },
    category: "web-db",
    categoryLabel: { id: "Web & Database", en: "Web & Database" },
    year: "2025",
    role: {
      id: "Database & Web Developer",
      en: "Database & Web Developer",
    },
    tech: ["MySQL", "Oracle SQL", "PHP", "ERD Modeling", "HTML / CSS"],
    accent: "#10B981",
    mockupType: "database",
    problem: {
      id: "Penyimpanan data yang tersebar di banyak file terpisah sering menyebabkan inkonsistensi relasi antar data mahasiswa, jadwal, dan transaksi.",
      en: "Scattered records across disconnected files often led to inconsistent relationships between student records, schedules, and transactions.",
    },
    solution: {
      id: "Merancang struktur tabel hingga 3NF dengan primary/foreign key yang jelas di MySQL dan Oracle SQL, dilengkapi query agregasi serta halaman CRUD berbasis PHP.",
      en: "Designed a 3NF-normalized schema with strict primary/foreign keys in MySQL and Oracle SQL, complemented by aggregation queries and a PHP CRUD web interface.",
    },
    highlights: {
      id: [
        "Perancangan ERD relasional lengkap (1-to-Many & Many-to-Many)",
        "Optimasi query JOIN, GROUP BY, dan filter laporan transaksi",
        "Antarmuka web PHP bersih untuk tambah, ubah, cari, dan cetak data",
      ],
      en: [
        "Complete relational ERD design (1-to-Many & Many-to-Many)",
        "Structured JOIN, GROUP BY, and summary queries for fast reporting",
        "Clean PHP web interface for creating, updating, searching, and exporting records",
      ],
    },
  },
  {
    id: "ops-analytics-dashboard",
    title: {
      id: "Dashboard Analitik Data Operasional & Pendaftaran",
      en: "Operational & Registration Data Analytics Dashboard",
    },
    shortDesc: {
      id: "Visualisasi data tren pendaftaran, rasio kelengkapan pembayaran, dan performa bulanan untuk membantu evaluasi operasional secara cepat.",
      en: "Interactive summary dashboard visualizing registration trends, payment completion rates, and monthly operational metrics for rapid evaluation.",
    },
    category: "data-admin",
    categoryLabel: { id: "Data & Analisis", en: "Data & Analytics" },
    year: "2026",
    role: {
      id: "Data Analyst",
      en: "Data Analyst",
    },
    tech: ["Excel Pivot", "Google Sheets", "SQL", "Data Cleaning", "Visualization"],
    accent: "#8B5CF6",
    mockupType: "analytics",
    problem: {
      id: "Data mentah berbentuk ribuan baris tabel sulit dibaca langsung untuk melihat tren kenaikan peserta atau kendala pembayaran.",
      en: "Raw multi-row tables were difficult to interpret at a glance when monitoring participant growth trends or payment bottlenecks.",
    },
    solution: {
      id: "Melakukan pembersihan data (data cleaning), mengelompokkan kategori utama, dan menyajikan grafik tren bulanan serta KPI ringkas dalam satu tampilan dashboard.",
      en: "Cleaned and standardized raw records, grouped key categories, and presented monthly trends alongside concise KPI cards in a single executive view.",
    },
    highlights: {
      id: [
        "Pipeline cleaning data untuk menghilangkan entri ganda & format tidak konsisten",
        "Visualisasi tren bulanan, persentase verifikasi, dan perbandingan kategori",
        "Siap diekspor ke slide presentasi laporan mingguan/bulanan",
      ],
      en: [
        "Data cleaning workflow eliminating duplicate entries and formatting inconsistencies",
        "Monthly trend charts, verification ratios, and category comparisons",
        "Export-ready metrics designed for weekly and monthly executive presentations",
      ],
    },
  },
  {
    id: "digital-archive-portal",
    title: {
      id: "Portal Pengarsipan Dokumen & Pelaporan Mingguan",
      en: "Digital Document Archive & Weekly Reporting Portal",
    },
    shortDesc: {
      id: "Sistem penataan arsip digital, indeks surat & naskah konten, serta template presentasi laporan mingguan yang terinspirasi dari pengalaman administrasi & PKL.",
      en: "Structured digital archiving framework, content script indexing, and weekly presentation reporting workflow inspired by office administration and internship experience.",
    },
    category: "data-admin",
    categoryLabel: { id: "Administrasi Digital", en: "Digital Admin" },
    year: "2024",
    role: {
      id: "Office Administration Specialist",
      en: "Office Administration Specialist",
    },
    tech: ["Google Workspace", "Microsoft Office", "Document Indexing", "Copywriting"],
    accent: "#F59E0B",
    mockupType: "archive",
    problem: {
      id: "Dokumen operasional, naskah media digital, dan laporan mingguan perlu ditemukan dalam hitungan detik dengan penamaan standar.",
      en: "Operational documents, digital content scripts, and weekly reports needed instant retrieval using consistent naming conventions.",
    },
    solution: {
      id: "Menerapkan hierarki folder terstandar, indeks pencarian berbasis spreadsheet, dan template presentasi mingguan yang ringkas dan profesional.",
      en: "Implemented standardized folder hierarchies, spreadsheet-based indexing, and concise weekly presentation report templates.",
    },
    highlights: {
      id: [
        "Standarisasi kode arsip surat, naskah digital, dan dokumentasi kegiatan",
        "Integrasi Google Drive, Docs, Sheets, dan Slides untuk kolaborasi tim",
        "Mempercepat penyusunan laporan evaluasi mingguan",
      ],
      en: [
        "Standardized archive coding for letters, scripts, and event documentation",
        "Integrated Google Drive, Docs, Sheets, and Slides for team collaboration",
        "Reduced turnaround time for weekly evaluation presentation decks",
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
      id: "Website portofolio modern dengan fitur Dual Theme (Light/Dark), bilingual ID/EN, 3D Coverflow Carousel, dan tata letak editorial responsif.",
      en: "Modern personal portfolio featuring Light/Dark theme switching, ID/EN bilingual toggle, 3D Coverflow Carousel, and responsive editorial typography.",
    },
    category: "web-db",
    categoryLabel: { id: "Web Development", en: "Web Development" },
    year: "2026",
    role: {
      id: "Web Developer",
      en: "Web Developer",
    },
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    accent: "#06B6D4",
    mockupType: "portfolio",
    repoUrl: "https://github.com/RaflyArrasyud/portfolio",
    problem: {
      id: "Membutuhkan platform personal yang mampu menampilkan keahlian lintas bidang (Web Dev, Database, Data Analyst, Administrasi) secara ringkas dan modern.",
      en: "Needed a unified personal showcase highlighting cross-disciplinary skills across Web Dev, Databases, Data Analytics, and Administration.",
    },
    solution: {
      id: "Membangun aplikasi Next.js berperforma tinggi dengan arsitektur data terpisah, animasi Framer Motion halus, serta dukungan ganti bahasa ID/EN instan.",
      en: "Built a high-performance Next.js application with clean data separation, smooth Framer Motion interactions, and instant ID/EN language switching.",
    },
    highlights: {
      id: [
        "Dual Theme (Light & Dark Mode) dengan transisi halus",
        "Dukungan penuh Bahasa Indonesia & Bahasa Inggris (ID / EN)",
        "Responsif optimal di desktop, tablet, maupun smartphone",
      ],
      en: [
        "Smooth Light & Dark Mode theme switcher",
        "Full Indonesian & English bilingual support (ID / EN)",
        "Fully responsive across desktop, tablet, and mobile devices",
      ],
    },
  },
];
