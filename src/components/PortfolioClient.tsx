"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Globe, Mail, MessageCircle } from "lucide-react";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}
import { Lang, PROFILE, UI_COPY } from "@/data/portfolio";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Capabilities from "./Capabilities";
import WorkGallery from "./WorkGallery";
import ContactModal from "./ContactModal";
import { ScrollProgressBar } from "./Motion3D";

export default function PortfolioClient() {
  const [lang, setLang] = useState<Lang>("id");
  const [isDark, setIsDark] = useState(true);
  const [contactOpen, setContactOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Sync theme with <html> class & localStorage
  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    if (savedTheme === "light") {
      setIsDark(false);
      document.documentElement.classList.remove("dark");
    } else {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    }

    const savedLang = window.localStorage.getItem("portfolio-lang");
    if (savedLang === "en" || savedLang === "id") {
      setLang(savedLang);
      document.documentElement.lang = savedLang;
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 420);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleToggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add("dark");
        window.localStorage.setItem("portfolio-theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        window.localStorage.setItem("portfolio-theme", "light");
      }
      return next;
    });
  };

  const handleToggleLang = () => {
    setLang((prev) => {
      const next: Lang = prev === "id" ? "en" : "id";
      document.documentElement.lang = next;
      window.localStorage.setItem("portfolio-lang", next);
      return next;
    });
  };

  return (
    <div className="relative min-h-screen w-full">
      {/* Hairline Top Scroll Progress Bar (inspired by ANYRUN.id) */}
      <ScrollProgressBar />

      {/* Floating Pill Navbar */}
      <Navbar
        lang={lang}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onToggleLang={handleToggleLang}
        onOpenContact={() => setContactOpen(true)}
      />

      {/* Floating Left-Edge Bilingual Toggle (desktop only; mobile uses navbar button so it never overlaps text) */}
      <button
        type="button"
        onClick={handleToggleLang}
        aria-label="Switch Language ID / EN"
        className="fixed top-1/2 left-4 z-40 hidden -translate-y-1/2 items-center gap-1.5 rounded-xl border border-black/10 bg-white/90 px-2.5 py-2 text-[11px] font-bold tracking-wider text-[#111318] shadow-lg backdrop-blur-md transition-all hover:scale-105 dark:border-white/15 dark:bg-[#141720]/90 dark:text-white md:flex"
      >
        <Globe className="h-3.5 w-3.5 text-blue-500" />
        <span>{lang.toUpperCase()}</span>
      </button>

      {/* Main Content */}
      <main>
        <Hero lang={lang} />
        <About lang={lang} />
        <Capabilities lang={lang} />
        <WorkGallery lang={lang} />
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-black/8 bg-[#F2F4F7] py-10 transition-colors duration-300 dark:border-white/[0.08] dark:bg-[#07080C]">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-6">
          <div className="text-center sm:text-left">
            <p className="text-xs font-bold tracking-[0.18em] text-[#111318] dark:text-white">
              {PROFILE.name}
            </p>
            <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
              © 2026 {PROFILE.name}.{" "}
              {UI_COPY.footer.rights[lang]}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 bg-white text-neutral-700 transition-colors hover:border-black/25 hover:text-[#111318] dark:border-white/10 dark:bg-white/[0.05] dark:text-neutral-300 dark:hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 bg-white text-neutral-700 transition-colors hover:border-black/25 hover:text-emerald-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-neutral-300 dark:hover:text-emerald-400"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 bg-white text-neutral-700 transition-colors hover:border-black/25 hover:text-blue-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-neutral-300 dark:hover:text-blue-400"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 bg-white text-neutral-700 transition-colors hover:border-black/25 hover:text-[#111318] dark:border-white/10 dark:bg-white/[0.05] dark:text-neutral-300 dark:hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="rounded-xl bg-[#111318] px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:bg-white dark:text-[#090A0F]"
            >
              {UI_COPY.nav.hireMe[lang]}
            </button>
          </div>
        </div>
      </footer>

      {/* Floating Scroll-to-Top Button (matching screenshot 4 bottom-right) */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label={UI_COPY.footer.backToTop[lang]}
          className="fixed right-5 bottom-5 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/90 text-[#111318] shadow-lg backdrop-blur-md transition-transform hover:scale-105 dark:border-white/15 dark:bg-[#151822]/90 dark:text-white"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      {/* Hire Me / Contact Modal */}
      <ContactModal
        lang={lang}
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
