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
  title: "Rafly Arrasyid — Web Developer, Database & Data Analyst",
  description:
    "Personal portfolio of Rafly Arrasyid — Information Systems student at Universitas Gunadarma specializing in Web Development, Database Management (MySQL & Oracle SQL), Data Analysis, and Structured Administration.",
  keywords: [
    "Rafly Arrasyid",
    "Web Developer",
    "Data Analyst",
    "Database",
    "MySQL",
    "Oracle SQL",
    "PHP",
    "Administrasi Perkantoran",
    "Universitas Gunadarma",
    "Portfolio",
  ],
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
