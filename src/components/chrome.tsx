"use client";
import { Zap, Menu, X, MapPin, Mail, Phone, Globe, Share2, AtSign, ArrowRight, ShieldAlert } from "lucide-react";
import { useState } from "react";
import { NAV, PageId } from "@/lib/data";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#" onClick={(e) => e.preventDefault()} className="flex items-center gap-2.5 shrink-0">
      <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-navy-900 shadow-lg shadow-navy-900/20">   
        <Zap className="h-5 w-5 text-amber-400 fill-amber-400" />
        <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
      </span>
      <span className="leading-none">
        <span className={`block text-[15px] font-extrabold tracking-tight ${light ? "text-white" : "text-navy-900"}`}>SORONG ENERGI</span>
        <span className={`block text-[10px] font-medium tracking-wide ${light ? "text-slate-300" : "text-slate-500"}`}>PT. Sorong Energi Tbk.</span>
      </span>
    </a>
  );
}

export function SimulationBanner() {
  return (
    <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-center">
      <p className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-1.5 text-[11px] font-semibold text-amber-800 sm:text-xs">
        <ShieldAlert className="h-3.5 w-3.5" />
        DATA SIMULASI AKADEMIK — Seluruh konten perusahaan ini adalah data simulasi untuk keperluan akademik dan bukan data perusahaan nyata.
        <a href="/admin" className="ml-1 underline underline-offset-2 hover:text-amber-900">Masuk CMS Admin →</a>
      </p>
    </div>
  );
}

export function Header({ page, go }: { page: PageId; go: (p: PageId) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <button key={n.id} onClick={() => go(n.id as PageId)}
              className={`relative rounded-lg px-3.5 py-2 text-[13.5px] font-semibold transition ${page === n.id ? "text-navy-900" : "text-slate-600 hover:text-navy-900 hover:bg-slate-100"}`}>
              {n.label}
              {page === n.id && <span className="absolute inset-x-3 -bottom-[13px] h-[3px] rounded-full bg-emerald-600" />}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={() => go("kontak")} className="hidden rounded-lg bg-navy-900 px-5 py-2.5 text-[13px] font-bold text-white shadow-md shadow-navy-900/20 transition hover:bg-navy-700 sm:block">Hubungi Kami</button>
          <button onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 lg:hidden" aria-label="Menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="animate-fadeIn border-t border-slate-100 bg-white px-4 py-3 lg:hidden">
          <div className="grid gap-1">
            {NAV.map((n) => (
              <button key={n.id} onClick={() => { go(n.id as PageId); setOpen(false); }}
                className={`rounded-lg px-4 py-3 text-left text-sm font-semibold ${page === n.id ? "bg-emerald-50 text-emerald-700" : "text-slate-700 hover:bg-slate-50"}`}>{n.label}</button>
            ))}
            <button onClick={() => { go("kontak"); setOpen(false); }} className="mt-2 rounded-lg bg-navy-900 px-4 py-3 text-sm font-bold text-white">Hubungi Kami</button>
          </div>
        </div>
      )}
    </header>
  );
}

export function Footer({ go }: { go: (p: PageId) => void }) {
  return (
    <footer className="bg-navy-900 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo light />
          <p className="mt-4 text-[13px] leading-relaxed text-slate-400">PT. Sorong Energi Tbk. hadir dengan solusi energi yang inovatif dan berkelanjutan untuk mendukung pembangunan Indonesia.</p>
          <div className="mt-5 flex gap-2">
            {[Globe, Share2, AtSign].map((Icon, i) => (
              <a key={i} href="#" onClick={(e) => e.preventDefault()} className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition hover:bg-emerald-600 hover:text-white"><Icon className="h-4 w-4" /></a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-sm font-bold text-white">Tentang Kami</h4>
          <ul className="mt-4 space-y-2.5 text-[13px]">
            {NAV.map((n) => <li key={n.id}><button onClick={() => go(n.id as PageId)} className="transition hover:text-emerald-400">{n.label}</button></li>)}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold text-white">Layanan</h4>
          <ul className="mt-4 space-y-2.5 text-[13px]">
            <li><button onClick={() => go("layanan")} className="hover:text-emerald-400">Pengembangan Energi</button></li>
            <li><button onClick={() => go("layanan")} className="hover:text-emerald-400">Infrastruktur Energi</button></li>
            <li><button onClick={() => go("layanan")} className="hover:text-emerald-400">Solusi Energi Terbarukan</button></li>
            <li><button onClick={() => go("layanan")} className="hover:text-emerald-400">Konsultasi dan Pengelolaan Energi</button></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold text-white">Info Kontak</h4>
          <ul className="mt-4 space-y-3 text-[13px]">
            <li className="flex gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /><span>Jl. Jenderal Sudirman No. 88, Sorong, Papua Barat Daya 98414</span></li>
            <li className="flex gap-2.5"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /><span>admin@sorongenergi.example.id</span></li>
            <li className="flex gap-2.5"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /><span>(0951) 322-5555</span></li>
          </ul>
          <p className="mt-4 inline-flex rounded-full bg-amber-400/15 px-3 py-1 text-[11px] font-bold text-amber-300">Simulasi Akademik</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center text-[12px] text-slate-400 sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p>© 2026 PT. Sorong Energi Tbk. Seluruh hak cipta dilindungi. (Data Simulasi Akademik)</p>
          <button onClick={() => go("kontak")} className="inline-flex items-center gap-1 font-semibold text-emerald-400 hover:text-emerald-300">Kontak <ArrowRight className="h-3.5 w-3.5" /></button>
        </div>
      </div>
    </footer>
  );
}

export function SectionHead({ kicker, title, desc, center = false }: { kicker: string; title: string; desc?: string; center?: boolean }) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-emerald-600">{kicker}</p>
      <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">{title}</h2>
      {desc && <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{desc}</p>}
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    "Selesai": "bg-emerald-600 text-white", "Terbit": "bg-emerald-600 text-white", "Aktif": "bg-emerald-600 text-white",
    "Dalam Pengerjaan": "bg-emerald-600 text-white", "Perencanaan": "bg-emerald-600 text-white",
    "Belum Dibaca": "bg-amber-100 text-amber-800", "Sudah Dibaca": "bg-slate-100 text-slate-600",
    "Draf": "bg-amber-100 text-amber-800", "Nonaktif": "bg-slate-200 text-slate-600",
  };
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold ${map[status] || "bg-slate-100 text-slate-700"}`}>{status}</span>;
}
