"use client";

import { ProjectItem } from "@/data/portfolio";

interface ProjectMockupProps {
  type: ProjectItem["mockupType"];
}

export default function ProjectMockup({ type }: ProjectMockupProps) {
  if (type === "loket23") {
    return (
      <div className="flex h-full w-full flex-col bg-[#0F172A] p-4 text-left text-white select-none">
        {/* Window bar */}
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
            VERIFIED 98.4%
          </span>
        </div>

        {/* KPI Cards */}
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

        {/* Table Preview */}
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
              <span className="font-mono text-[8.5px] text-slate-300">{row[0]}</span>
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

  if (type === "database") {
    return (
      <div className="flex h-full w-full flex-col bg-[#0C1219] p-4 text-left text-white select-none">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <span className="font-mono text-[10px] font-semibold text-emerald-400">
            ERD · MySQL &amp; Oracle SQL
          </span>
          <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[8px] text-slate-300">
            3NF SCHEMA
          </span>
        </div>

        {/* ERD Visual */}
        <div className="mt-3 grid flex-1 grid-cols-3 items-center gap-2.5">
          <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-2 font-mono text-[8px]">
            <p className="border-b border-emerald-500/30 pb-1 font-bold text-emerald-300">
              tb_mahasiswa
            </p>
            <p className="mt-1 text-amber-300">PK id_mhs</p>
            <p className="text-slate-300">nama_lengkap</p>
            <p className="text-slate-300">prodi</p>
          </div>
          <div className="rounded-lg border border-blue-500/40 bg-blue-500/10 p-2 font-mono text-[8px]">
            <p className="border-b border-blue-500/30 pb-1 font-bold text-blue-300">
              tb_transaksi
            </p>
            <p className="mt-1 text-amber-300">PK id_trx</p>
            <p className="text-cyan-300">FK id_mhs</p>
            <p className="text-cyan-300">FK id_kursus</p>
            <p className="text-slate-300">va_status</p>
          </div>
          <div className="rounded-lg border border-violet-500/40 bg-violet-500/10 p-2 font-mono text-[8px]">
            <p className="border-b border-violet-500/30 pb-1 font-bold text-violet-300">
              tb_kursus
            </p>
            <p className="mt-1 text-amber-300">PK id_kursus</p>
            <p className="text-slate-300">judul_kelas</p>
            <p className="text-slate-300">biaya</p>
          </div>
        </div>

        {/* SQL Console */}
        <div className="mt-2.5 rounded-lg border border-white/10 bg-black/50 p-2 font-mono text-[8.5px] leading-relaxed text-slate-300">
          <span className="text-blue-400">SELECT</span> m.nama, k.judul, t.va_status{" "}
          <span className="text-blue-400">FROM</span> tb_transaksi t{" "}
          <span className="text-emerald-400">JOIN</span> tb_mahasiswa m{" "}
          <span className="text-blue-400">ON</span> t.id_mhs = m.id_mhs;
        </div>
      </div>
    );
  }

  if (type === "analytics") {
    const bars = [42, 65, 58, 82, 74, 95, 88];
    return (
      <div className="flex h-full w-full flex-col bg-[#121024] p-4 text-left text-white select-none">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <span className="text-[10px] font-semibold text-violet-300">
            Analytics · Registration &amp; Ops KPI
          </span>
          <span className="rounded-full bg-violet-500/20 px-2 py-0.5 text-[8px] font-bold text-violet-300">
            +24.6% MoM
          </span>
        </div>

        {/* Bar Chart */}
        <div className="mt-4 flex flex-1 items-end justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 pt-6 pb-3">
          {bars.map((height, idx) => (
            <div key={idx} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
              <div
                className="w-full rounded-t-md bg-gradient-to-t from-violet-600 to-cyan-400"
                style={{ height: `${height}%` }}
              />
              <span className="text-[8px] text-slate-400">
                {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"][idx]}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-2.5 flex items-center justify-between text-[9px] text-slate-300">
          <span>Data Accuracy: <strong className="text-emerald-400">99.2%</strong></span>
          <span>Clean Records: <strong className="text-white">1,840</strong></span>
        </div>
      </div>
    );
  }

  if (type === "archive") {
    return (
      <div className="flex h-full w-full flex-col bg-[#181410] p-4 text-left text-white select-none">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <span className="text-[10px] font-semibold text-amber-300">
            Digital Archive · Document Index
          </span>
          <span className="rounded bg-amber-500/20 px-2 py-0.5 text-[8px] font-bold text-amber-300">
            BNSP STANDARD
          </span>
        </div>

        <div className="mt-3 space-y-2 flex-1">
          {[
            { code: "ADM-2026-01", name: "Rekap_VA_Workshop_Batch04.xlsx", tag: "FINANCE" },
            { code: "ADM-2026-02", name: "Daftar_Peserta_Kursus_UG.csv", tag: "DATABASE" },
            { code: "CNT-2022-08", name: "Naskah_Spotify_Digital_Ep08.docx", tag: "SCRIPT" },
            { code: "RPT-2026-03", name: "Laporan_Mingguan_Presentasi.pptx", tag: "REPORT" },
          ].map((doc) => (
            <div
              key={doc.code}
              className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-[9px]"
            >
              <div className="min-w-0">
                <p className="truncate font-semibold text-slate-100">{doc.name}</p>
                <p className="font-mono text-[8px] text-slate-400">{doc.code}</p>
              </div>
              <span className="ml-2 shrink-0 rounded bg-amber-500/15 px-1.5 py-0.5 text-[7.5px] font-bold text-amber-300">
                {doc.tag}
              </span>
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
          Next.js · TypeScript · Tailwind · ID / EN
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
