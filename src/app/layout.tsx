import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-five-peach-v1sy80td9b.vercel.app"
  ),
  title: "Rafly Arrasyid — Web Developer, Database & Data Analyst",
  description:
    "Personal portfolio of Rafly Arrasyid — Information Systems student at Universitas Gunadarma building full-stack Laravel/React/Next.js web apps, MySQL & Oracle SQL databases, and statistical data analysis.",
  keywords: [
    "Rafly Arrasyid",
    "Web Developer",
    "Data Analyst",
    "Database",
    "Laravel",
    "Next.js",
    "MySQL",
    "Oracle SQL",
    "PHP",
    "Administrasi Perkantoran",
    "Universitas Gunadarma",
    "Portfolio",
  ],
  openGraph: {
    title: "Rafly Arrasyid — Web Developer, Database & Data Analyst",
    description:
      "Full-stack Web Developer (Laravel, React, Next.js), Database Specialist (MySQL, Oracle SQL), Data Analyst & BNSP-Certified Office Administration.",
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    siteName: "Rafly Arrasyid Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rafly Arrasyid — Web Developer, Database & Data Analyst",
    description:
      "Interactive bilingual portfolio featuring 3D Lanyard ID Card, full-stack Laravel & React projects, and statistical data analysis.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#E8EAED] text-[#111318] antialiased selection:bg-blue-500/20 selection:text-blue-600 dark:bg-[#090A0F] dark:text-[#F4F5F7] dark:selection:bg-blue-400/25 dark:selection:text-blue-300">
        {children}
      </body>
    </html>
  );
}
