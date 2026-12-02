"use client";

import { useState } from "react";
import { Globe, Menu, Moon, Sun, X } from "lucide-react";
import { Lang, PROFILE, UI_COPY } from "@/data/portfolio";

interface NavbarProps {
  lang: Lang;
  isDark: boolean;
  onToggleTheme: () => void;
  onToggleLang: () => void;
  onOpenContact: () => void;
}

export default function Navbar({
  lang,
  isDark,
  onToggleTheme,
  onToggleLang,
  onOpenContact,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: "#work", label: UI_COPY.nav.work[lang] },
    { href: "#capabilities", label: UI_COPY.nav.capabilities[lang] },
    { href: "#about", label: UI_COPY.nav.about[lang] },
  ];

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6">
      <nav className="mx-auto flex max-w-5xl items-center justify-between rounded-2xl border border-black/10 bg-white/85 px-4 py-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-[#111319]/85 dark:shadow-[0_12px_36px_rgba(0,0,0,0.45)] sm:px-5">
        {/* Brand */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#111318] text-xs font-extrabold tracking-tight text-white transition-transform duration-200 group-hover:scale-105 dark:bg-white dark:text-[#090A0F]">
            {PROFILE.initials}
          </span>
          <span className="text-xs font-bold tracking-[0.22em] text-[#111318] dark:text-white">
            {PROFILE.shortName}
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-7 md:flex">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[11px] font-semibold tracking-[0.18em] text-neutral-600 transition-colors hover:text-[#111318] dark:text-neutral-400 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Mobile-only compact ID/EN toggle inside navbar (prevents floating overlap on small screens) */}
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Switch Language ID / EN"
            className="flex h-9 items-center gap-1 rounded-xl border border-black/10 bg-black/[0.03] px-2.5 text-[11px] font-bold tracking-wider text-neutral-700 transition-all hover:bg-black/[0.08] dark:border-white/10 dark:bg-white/[0.04] dark:text-neutral-200 dark:hover:bg-white/[0.1] md:hidden"
          >
            <Globe className="h-3.5 w-3.5 text-blue-500" />
            <span>{lang.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle Dark/Light Theme"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 bg-black/[0.03] text-neutral-700 transition-all hover:bg-black/[0.08] dark:border-white/10 dark:bg-white/[0.04] dark:text-neutral-200 dark:hover:bg-white/[0.1]"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenContact}
            className="hidden rounded-xl border border-[#111318] px-4 py-2 text-xs font-semibold tracking-wide text-[#111318] transition-all hover:bg-[#111318] hover:text-white dark:border-white/25 dark:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-[#090A0F] sm:inline-flex"
          >
            {UI_COPY.nav.hireMe[lang]}
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 text-neutral-700 dark:border-white/10 dark:text-neutral-200 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-5xl rounded-2xl border border-black/10 bg-white/95 p-4 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-[#111319]/95 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-xs font-semibold tracking-[0.18em] text-neutral-700 hover:bg-black/5 dark:text-neutral-300 dark:hover:bg-white/5"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContact();
              }}
              className="mt-1 rounded-xl bg-[#111318] px-4 py-2.5 text-center text-xs font-semibold text-white dark:bg-white dark:text-[#090A0F]"
            >
              {UI_COPY.nav.hireMe[lang]}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
