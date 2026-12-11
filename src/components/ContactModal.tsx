"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  MessageCircle,
  Send,
  X,
} from "lucide-react";
import { Lang, PROFILE, UI_COPY } from "@/data/portfolio";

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

interface ContactModalProps {
  lang: Lang;
  open: boolean;
  onClose: () => void;
}

export default function ContactModal({
  lang,
  open,
  onClose,
}: ContactModalProps) {
  const [tab, setTab] = useState<"quick" | "form">("quick");
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sentNotice, setSentNotice] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSendViaEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !message.trim()) return;
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName.trim()}`
    );
    const body = encodeURIComponent(
      `Halo Rafly,\n\nNama: ${senderName.trim()}\nEmail: ${senderEmail.trim() || "-"}\n\nPesan:\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 3500);
  };

  const handleSendViaWhatsApp = () => {
    if (!senderName.trim() || !message.trim()) return;
    const text = encodeURIComponent(
      `Halo Rafly, saya ${senderName.trim()}${
        senderEmail.trim() ? ` (${senderEmail.trim()})` : ""
      }.\n\n${message.trim()}`
    );
    window.open(`${PROFILE.whatsappUrl}?text=${text}`, "_blank", "noopener,noreferrer");
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 3500);
  };

  const formReady = senderName.trim().length > 0 && message.trim().length > 0;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-black/10 bg-white p-6 shadow-2xl dark:border-white/15 dark:bg-[#11131A] sm:p-7"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact dialog"
              className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-black/[0.04] text-neutral-600 hover:bg-black/10 dark:border-white/10 dark:bg-white/[0.06] dark:text-neutral-300 dark:hover:bg-white/15"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-[10px] font-semibold tracking-[0.22em] text-blue-600 dark:text-blue-400">
              {UI_COPY.contactModal.eyebrow[lang]}
            </p>
            <h3 className="mt-2 pr-8 font-display text-2xl font-bold text-[#111318] dark:text-white">
              {UI_COPY.contactModal.title[lang]}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
              {UI_COPY.contactModal.subtitle[lang]}
            </p>

            {/* Tab Switcher: Quick Links vs Direct Message Form */}
            <div className="mt-5 grid grid-cols-2 gap-1.5 rounded-2xl border border-black/10 bg-black/[0.03] p-1 dark:border-white/10 dark:bg-white/[0.04]">
              <button
                type="button"
                onClick={() => setTab("quick")}
                className={`rounded-xl py-2 text-xs font-semibold transition-all ${
                  tab === "quick"
                    ? "bg-white text-[#111318] shadow-sm dark:bg-white dark:text-[#090A0F]"
                    : "text-neutral-600 hover:text-[#111318] dark:text-neutral-400 dark:hover:text-white"
                }`}
              >
                {UI_COPY.contactModal.tabQuick[lang]}
              </button>
              <button
                type="button"
                onClick={() => setTab("form")}
                className={`rounded-xl py-2 text-xs font-semibold transition-all ${
                  tab === "form"
                    ? "bg-white text-[#111318] shadow-sm dark:bg-white dark:text-[#090A0F]"
                    : "text-neutral-600 hover:text-[#111318] dark:text-neutral-400 dark:hover:text-white"
                }`}
              >
                {UI_COPY.contactModal.tabForm[lang]}
              </button>
            </div>

            {tab === "quick" ? (
              <>
                {/* Quick Copy Email Box */}
                <div className="mt-4 flex items-center justify-between rounded-2xl border border-black/10 bg-black/[0.02] px-3.5 py-2.5 dark:border-white/10 dark:bg-white/[0.04]">
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold text-neutral-500 dark:text-neutral-400">
                      EMAIL
                    </p>
                    <p className="truncate text-xs font-semibold text-[#111318] dark:text-white">
                      {PROFILE.email}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="ml-3 inline-flex shrink-0 items-center gap-1 rounded-lg border border-black/10 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#111318] transition-colors hover:bg-neutral-100 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        {UI_COPY.contactModal.copied[lang]}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        {UI_COPY.contactModal.copyEmail[lang]}
                      </>
                    )}
                  </button>
                </div>

                {/* Direct Links */}
                <div className="mt-3.5 space-y-2.5">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center justify-between rounded-2xl bg-[#111318] px-4 py-3 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:bg-white dark:text-[#090A0F]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Mail className="h-4 w-4" />
                      {UI_COPY.contactModal.emailLabel[lang]}
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-black/10 bg-black/[0.02] px-4 py-3 text-xs font-semibold text-[#111318] transition-colors hover:bg-black/[0.06] dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:hover:bg-white/[0.09]"
                  >
                    <span className="flex items-center gap-2.5">
                      <MessageCircle className="h-4 w-4 text-emerald-500" />
                      {UI_COPY.contactModal.waLabel[lang]} ({PROFILE.phone})
                    </span>
                    <ArrowUpRight className="h-4 w-4 opacity-60" />
                  </a>

                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-black/10 bg-black/[0.02] px-4 py-3 text-xs font-semibold text-[#111318] transition-colors hover:bg-black/[0.06] dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:hover:bg-white/[0.09]"
                  >
                    <span className="flex items-center gap-2.5">
                      <LinkedInIcon className="h-4 w-4 text-blue-500" />
                      {UI_COPY.contactModal.linkedinLabel[lang]}
                    </span>
                    <ArrowUpRight className="h-4 w-4 opacity-60" />
                  </a>

                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-black/10 bg-black/[0.02] px-4 py-3 text-xs font-semibold text-[#111318] transition-colors hover:bg-black/[0.06] dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:hover:bg-white/[0.09]"
                  >
                    <span className="flex items-center gap-2.5">
                      <GitHubIcon className="h-4 w-4 text-[#111318] dark:text-white" />
                      {UI_COPY.contactModal.githubLabel[lang]}
                    </span>
                    <ArrowUpRight className="h-4 w-4 opacity-60" />
                  </a>

                  <a
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-black/10 bg-black/[0.02] px-4 py-3 text-xs font-semibold text-[#111318] transition-colors hover:bg-black/[0.06] dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:hover:bg-white/[0.09]"
                  >
                    <span className="flex items-center gap-2.5">
                      <FileText className="h-4 w-4 text-amber-500" />
                      {UI_COPY.contactModal.cvLabel[lang]}
                    </span>
                    <ArrowUpRight className="h-4 w-4 opacity-60" />
                  </a>
                </div>
              </>
            ) : (
              <form onSubmit={handleSendViaEmail} className="mt-4 space-y-3.5">
                <div>
                  <label className="block text-[11px] font-semibold text-neutral-700 dark:text-neutral-300">
                    {UI_COPY.contactModal.form.nameLabel[lang]} *
                  </label>
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder={UI_COPY.contactModal.form.namePlaceholder[lang]}
                    className="mt-1.5 w-full rounded-xl border border-black/12 bg-black/[0.02] px-3.5 py-2.5 text-xs text-[#111318] placeholder:text-neutral-400 focus:border-blue-500 focus:outline-none dark:border-white/12 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-neutral-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-neutral-700 dark:text-neutral-300">
                    {UI_COPY.contactModal.form.emailLabel[lang]}
                  </label>
                  <input
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder={UI_COPY.contactModal.form.emailPlaceholder[lang]}
                    className="mt-1.5 w-full rounded-xl border border-black/12 bg-black/[0.02] px-3.5 py-2.5 text-xs text-[#111318] placeholder:text-neutral-400 focus:border-blue-500 focus:outline-none dark:border-white/12 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-neutral-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-neutral-700 dark:text-neutral-300">
                    {UI_COPY.contactModal.form.messageLabel[lang]} *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      UI_COPY.contactModal.form.messagePlaceholder[lang]
                    }
                    className="mt-1.5 w-full resize-none rounded-xl border border-black/12 bg-black/[0.02] px-3.5 py-2.5 text-xs text-[#111318] placeholder:text-neutral-400 focus:border-blue-500 focus:outline-none dark:border-white/12 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-neutral-500"
                  />
                </div>

                {sentNotice && (
                  <p className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                    {UI_COPY.contactModal.form.successMsg[lang]}
                  </p>
                )}

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <button
                    type="submit"
                    disabled={!formReady}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#111318] px-3.5 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 dark:bg-white dark:text-[#090A0F]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {UI_COPY.contactModal.form.sendEmailBtn[lang]}
                  </button>
                  <button
                    type="button"
                    disabled={!formReady}
                    onClick={handleSendViaWhatsApp}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    {UI_COPY.contactModal.form.sendWaBtn[lang]}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
