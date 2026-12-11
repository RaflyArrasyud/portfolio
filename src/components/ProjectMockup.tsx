"use client";

import { ProjectItem } from "@/data/portfolio";

interface ProjectMockupProps {
  type: ProjectItem["mockupType"];
  imageUrl?: string;
}

export default function ProjectMockup({ type, imageUrl }: ProjectMockupProps) {
  // Real screenshot preview (e.g. MPL S17 Excel Spearman Correlation chart)
  if (imageUrl) {
    return (
      <div className="flex h-full w-full flex-col bg-[#0F172A] select-none">
        <div className="flex items-center justify-between border-b border-white/10 bg-[#111827] px-3 py-1.5 text-white">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400" />
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="ml-1.5 font-mono text-[9px] font-semibold text-slate-300">
              MPL_S17_Spearman_Analysis.xlsx
            </span>
          </div>
          <span className="rounded bg-violet-500/20 px-1.5 py-0.5 text-[8px] font-bold text-violet-300">
            ρ = 0.16
          </span>
        </div>
        <div className="relative flex-1 overflow-hidden bg-white p-1.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt="Project preview"
            draggable={false}
            className="h-full w-full object-contain"
          />
        </div>
      </div>
    );
  }

  if (type === "anyrun") {
    return (
      <div className="flex h-full w-full flex-col bg-gradient-to-br from-[#0B1120] via-[#0F172A] to-[#111827] p-4 text-left text-white select-none">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-blue-500 px-1.5 py-0.5 text-[9px] font-black tracking-wider text-white">
              ANYRUN.id
            </span>
            <span className="text-[9px] text-slate-400">
              Laravel 12 · Inertia React
            </span>
          </div>
          <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[8px] font-bold text-emerald-300">
            MySQL · TS
          </span>
        </div>

        {/* Hero Banner */}
        <div className="mt-3 rounded-xl border border-blue-500/25 bg-gradient-to-r from-blue-600/25 to-cyan-500/15 p-3">
          <p className="text-[8px] font-bold tracking-[0.2em] text-cyan-300">
            EVENT ECOSYSTEM PLATFORM
          </p>
          <p className="mt-1 font-display text-sm font-bold text-white">
            Discover, Promote &amp; Manage Events
          </p>
          <p className="mt-0.5 text-[9px] text-slate-300">
            Multi-role portal · Event directory · Organizer promotions
          </p>
        </div>

        {/* Mini Event Cards */}
        <div className="mt-3 grid flex-1 grid-cols-3 gap-2">
          {[
            { name: "Jakarta 10K", tag: "RUNNING", color: "text-cyan-300" },
            { name: "Tech Summit", tag: "CONFERENCE", color: "text-blue-300" },
            { name: "Fun Run UG", tag: "COMMUNITY", color: "text-emerald-300" },
          ].map((ev) => (
            <div
              key={ev.name}
              className="flex flex-col justify-between rounded-lg border border-white/10 bg-white/[0.04] p-2"
            >
              <span className={`text-[7.5px] font-bold ${ev.color}`}>{ev.tag}</span>
              <div>
                <p className="truncate text-[9.5px] font-bold text-white">
                  {ev.name}
                </p>
                <p className="text-[8px] text-slate-400">Open Reg</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "eventku") {
    return (
      <div className="flex h-full w-full flex-col bg-[#0C1418] p-4 text-left text-white select-none">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="text-[10px] font-bold tracking-wide text-emerald-300">
              EventKu · Laravel 10
            </span>
          </div>
          <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-[8px] font-bold text-emerald-300">
            MIDTRANS QRIS
          </span>
        </div>

        {/* 2-Column Ticket + Check-In Preview */}
        <div className="mt-3 grid flex-1 grid-cols-5 gap-2.5">
          <div className="col-span-3 flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
            <div>
              <span className="rounded bg-blue-500/20 px-1.5 py-0.5 text-[7.5px] font-bold text-blue-300">
                E-TICKET &amp; CERT A4
              </span>
              <p className="mt-1.5 text-[11px] font-bold text-white">
                Workshop Sistem Informasi
              </p>
              <p className="mt-0.5 text-[8.5px] text-slate-400">
                Roles: Peserta · Organizer · Admin
              </p>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1.5 text-[8px]">
              <div className="rounded bg-black/35 p-1.5">
                <p className="text-slate-400">PAYMENT</p>
                <p className="font-bold text-emerald-400">QRIS PAID</p>
              </div>
              <div className="rounded bg-black/35 p-1.5">
                <p className="text-slate-400">CHECK-IN</p>
                <p className="font-bold text-cyan-300">1x QR SCAN</p>
              </div>
            </div>
          </div>

          {/* QR Code Visual */}
          <div className="col-span-2 flex flex-col items-center justify-center rounded-xl border border-emerald-500/25 bg-white p-2 text-[#111318]">
            <div className="grid grid-cols-5 gap-0.5 p-1">
              {[1,1,1,0,1, 1,0,1,1,0, 1,1,0,1,1, 0,1,1,0,1, 1,0,1,1,1].map((cell, i) => (
                <span
                  key={i}
                  className={`h-2.5 w-2.5 rounded-[1px] ${cell ? "bg-[#111318]" : "bg-transparent"}`}
                />
              ))}
            </div>
            <p className="mt-1 font-mono text-[7.5px] font-bold text-neutral-700">
              VERIFY QR
            </p>
          </div>
        </div>

        <div className="mt-2.5 flex items-center justify-between text-[8.5px] text-slate-400">
          <span>SQLite · Alpine.js · Blade</span>
          <span className="text-emerald-300">A4 Certificate Verifier ✓</span>
        </div>
      </div>
    );
  }

  if (type === "tokokue") {
    return (
      <div className="flex h-full w-full flex-col bg-[#1A130D] p-4 text-left text-white select-none">
        <div className="flex items-center justify-between border-b border-amber-500/20 pb-2">
          <span className="text-[10px] font-bold tracking-wide text-amber-300">
            Toko Kue Ibu Shinta
          </span>
          <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[8px] font-bold text-amber-300">
            LIVE SOCKET.IO
          </span>
        </div>

        <div className="mt-3 grid flex-1 grid-cols-2 gap-2.5">
          {[
            { name: "Nastar Premium", price: "Rp 85K", status: "Ready Stock" },
            { name: "Kastengel Keju", price: "Rp 90K", status: "Best Seller" },
            { name: "Bolu Gulung", price: "Rp 65K", status: "Fresh Daily" },
            { name: "Lapis Legit", price: "Rp 145K", status: "Pre-Order" },
          ].map((item) => (
            <div
              key={item.name}
              className="flex flex-col justify-between rounded-xl border border-amber-500/20 bg-white/[0.04] p-2.5"
            >
              <span className="text-[7.5px] font-semibold text-amber-300/90">
                {item.status}
              </span>
              <div>
                <p className="truncate text-[10px] font-bold text-white">
                  {item.name}
                </p>
                <p className="font-mono text-[9px] text-emerald-300">
                  {item.price}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-2.5 flex items-center justify-between text-[8.5px] text-amber-200/70">
          <span>React 19 · Vite · Firebase</span>
          <span>QR Order Tracking</span>
        </div>
      </div>
    );
  }

  if (type === "loket23") {
    return (
      <div className="flex h-full w-full flex-col bg-[#0F172A] p-4 text-left text-white select-none">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="ml-2 text-[10px] font-semibold tracking-wider text-slate-300">
              LOKET23 · VA &amp; Workshop Recap
            </span>
          </div>
          <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 text-[9px] font-semibold text-emerald-300">
            VERIFIED
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2">
            <p className="text-[8px] text-slate-400">PARTICIPANTS</p>
            <p className="mt-0.5 text-sm font-bold text-white">428</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2">
            <p className="text-[8px] text-slate-400">VA PAID</p>
            <p className="mt-0.5 text-sm font-bold text-emerald-400">421</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2">
            <p className="text-[8px] text-slate-400">BATCHES</p>
            <p className="mt-0.5 text-sm font-bold text-blue-400">12</p>
          </div>
        </div>

        <div className="mt-3 flex-1 overflow-hidden rounded-lg border border-white/10 bg-slate-900/80 p-2 text-[9px]">
          <div className="grid grid-cols-4 border-b border-white/10 pb-1 font-semibold text-slate-400">
            <span>NPM</span>
            <span>WORKSHOP</span>
            <span>VA STATUS</span>
            <span className="text-right">AMOUNT</span>
          </div>
          {[
            ["50424108", "Oracle SQL", "PAID", "Rp 250K"],
            ["50424219", "Web Dev PHP", "PAID", "Rp 250K"],
            ["50424304", "Data Excel", "PAID", "Rp 200K"],
            ["50424412", "MySQL Basic", "PENDING", "Rp 200K"],
          ].map((row, idx) => (
            <div
              key={idx}
              className="grid grid-cols-4 items-center border-b border-white/5 py-1.5 text-slate-200 last:border-0"
            >
              <span className="font-mono text-[8.5px] text-slate-300">
                {row[0]}
              </span>
              <span className="truncate">{row[1]}</span>
              <span>
                <span
                  className={`rounded px-1.5 py-0.5 text-[7.5px] font-bold ${
                    row[2] === "PAID"
                      ? "bg-emerald-500/20 text-emerald-300"
                      : "bg-amber-500/20 text-amber-300"
                  }`}
                >
                  {row[2]}
                </span>
              </span>
              <span className="text-right font-mono text-[8.5px]">{row[3]}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // portfolio mockup
  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0B0D14] via-[#111827] to-[#0B0D14] p-4 text-left text-white select-none">
      <div className="mx-auto flex w-4/5 items-center justify-between rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[8px]">
        <span className="font-bold tracking-widest">RA · RAFLY</span>
        <span className="text-slate-300">WORK · SKILLS · ABOUT</span>
        <span className="rounded-full bg-white px-2 py-0.5 font-bold text-black">
          Hire Me
        </span>
      </div>

      <div className="my-auto text-center">
        <p className="font-display text-2xl font-extrabold tracking-tight text-white/25">
          RAFLY ARRASYID
        </p>
        <p className="mt-1 text-[10px] font-medium text-cyan-300">
          3D Lanyard · Next.js · TypeScript · ID / EN
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center text-[8px]">
        <div className="rounded-lg border border-white/10 bg-white/5 py-1.5">
          Dark / Light
        </div>
        <div className="rounded-lg border border-white/10 bg-white/5 py-1.5">
          Bilingual ID/EN
        </div>
        <div className="rounded-lg border border-white/10 bg-white/5 py-1.5">
          3D Carousel
        </div>
      </div>
    </div>
  );
}
