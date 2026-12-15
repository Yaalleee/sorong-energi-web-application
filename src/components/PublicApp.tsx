"use client";
import { useMemo, useState } from "react";
import { Zap, ShieldCheck, Leaf, Users, ArrowRight, ArrowUpRight, Search, MapPin, Calendar, X, CheckCircle2, Send, ChevronRight, Building2, Target, Eye, HeartHandshake, Sun, Network, ClipboardList, Activity, Radio, Phone, Mail, Clock, Sparkles, TrendingUp, Award, Globe2, Clipboard } from "lucide-react";
import { useStore } from "@/lib/store";
import { IMG, PageId, Layanan, Proyek, Berita } from "@/lib/data";
import { Header, Footer, SimulationBanner, SectionHead, StatusBadge } from "./chrome";

const ICONS: Record<string, any> = { Zap, Sun, Network, ClipboardList, Activity, Radio, Clipboard };

function Hero({ go }: { go: (p: PageId) => void }) {
  return (
    <section className="relative overflow-hidden bg-navy-900">
      <img src={IMG.hero} alt="Pembangkit energi Sorong" className="absolute inset-0 h-full w-full object-cover opacity-90" />
      <div className="absolute inset-0 bg-linear-to-r from-navy-950/95 via-navy-900/75 to-navy-900/20" />
      <div className="absolute inset-0 bg-linear-to-t from-navy-950/70 via-transparent to-transparent" />
      <div className="relative mx-auto flex min-h-[540px] max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 lg:px-8 lg:min-h-[600px]">
        <div className="max-w-2xl animate-fadeUp">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white shadow-lg shadow-emerald-900/40">
            <Sparkles className="h-3.5 w-3.5" /> Energi untuk Indonesia
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]">Menggerakkan Energi,<br />Membangun Masa Depan</h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-slate-200 sm:text-base">PT. Sorong Energi Tbk. hadir dengan solusi energi yang inovatif dan berkelanjutan untuk mendukung pembangunan Indonesia — dari Sorong untuk Nusantara.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => go("layanan")} className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-emerald-900/30 transition hover:bg-emerald-500">Jelajahi Layanan <ArrowRight className="h-4 w-4" /></button>
            <button onClick={() => go("tentang")} className="rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-navy-900 shadow-xl transition hover:bg-slate-100">Tentang Perusahaan</button>
          </div>
          <div className="mt-10 flex flex-wrap gap-6 border-t border-white/15 pt-6">
            {[["120+", "MW Kapasitas Terpasang"], ["6", "Proyek Beroperasi"], ["98%", "Keandalan Pasokan"], ["15+", "Tahun Pengalaman"]].map(([v, l]) => (
              <div key={l}><p className="text-2xl font-extrabold text-white">{v}</p><p className="text-xs text-slate-300">{l}</p></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PageHero({ title, desc, img }: { title: string; desc: string; img: string }) {
  return (
    <section className="relative overflow-hidden bg-navy-900">
      <img src={img} alt={title} className="absolute inset-0 h-full w-full object-cover opacity-50" />
      <div className="absolute inset-0 bg-linear-to-r from-navy-950/95 via-navy-900/80 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-400">PT. Sorong Energi Tbk.</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-300">{desc}</p>
      </div>
    </section>
  );
}

function LayananCard({ item, onClick }: { item: Layanan; onClick: () => void }) {
  const Icon = ICONS[item.ikon] || Zap;
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-44 overflow-hidden">
        <img src={item.gambar} alt={item.judul} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-navy-900">{item.kategori}</span>
      </div>
      <div className="p-5">
        <div className="flex items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-600"><Icon className="h-5 w-5" /></span>
          <div>
            <h3 className="font-bold text-navy-900">{item.judul}</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600 line-clamp-2">{item.deskripsi}</p>
          </div>
        </div>
        <button onClick={onClick} className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-bold text-emerald-700 hover:gap-2.5 transition-all">Detail Layanan <ArrowRight className="h-4 w-4" /></button>
      </div>
    </article>
  );
}

function ProyekCard({ item, onClick }: { item: Proyek; onClick: () => void }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-44 overflow-hidden">
        <img src={item.gambar} alt={item.nama} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute right-3 top-3"><StatusBadge status={item.status} /></span>
      </div>
      <div className="p-5">
        <h3 className="font-bold text-navy-900">{item.nama}</h3>
        <p className="mt-1 flex items-center gap-1 text-[12px] text-slate-500"><MapPin className="h-3.5 w-3.5" />{item.lokasi}</p>
        <div className="mt-3 flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-[12px] font-semibold text-slate-700">
          <span>{item.kapasitas}</span><span className="text-slate-400">•</span><span>{item.tahun}</span><span className="text-slate-400">•</span><span>{item.kategori}</span>
        </div>
        <button onClick={onClick} className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-bold text-emerald-700 hover:gap-2.5 transition-all">Detail Proyek <ArrowRight className="h-4 w-4" /></button>
      </div>
    </article>
  );
}

function BeritaCard({ item, onClick }: { item: Berita; onClick: () => void }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-44 overflow-hidden">
        <img src={item.gambar} alt={item.judul} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-full bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white">{item.kategori}</span>
      </div>
      <div className="p-5">
        <p className="flex items-center gap-1.5 text-[12px] font-medium text-slate-500"><Calendar className="h-3.5 w-3.5" />{item.tanggal} • {item.penulis}</p>
        <h3 className="mt-2 font-bold leading-snug text-navy-900 line-clamp-2">{item.judul}</h3>
        <p className="mt-2 text-[13px] leading-relaxed text-slate-600 line-clamp-2">{item.ringkasan}</p>
        <button onClick={onClick} className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-bold text-emerald-700 hover:gap-2.5 transition-all">Baca Selengkapnya <ArrowRight className="h-4 w-4" /></button>
      </div>
    </article>
  );
}

function DetailModal({ title, img, children, onClose }: { title: string; img: string; children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-80 flex items-end justify-center bg-navy-950/70 backdrop-blur-sm sm:items-center sm:p-4" onClick={onClose}>
      <div className="animate-fadeUp max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl" onClick={(e) => e.stopPropagation()}>
        <div className="relative h-56 sm:h-64">
          <img src={img} alt={title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent" />
          <button onClick={onClose} className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-slate-800 shadow hover:bg-white"><X className="h-5 w-5" /></button>
          <h3 className="absolute bottom-4 left-5 right-5 text-xl font-extrabold text-white sm:text-2xl">{title}</h3>
        </div>
        <div className="p-5 sm:p-7">{children}</div>
      </div>
    </div>
  );
}

function ContactForm({ compact = false }: { compact?: boolean }) {
  const { addPesan } = useStore();
  const [form, setForm] = useState({ nama: "", email: "", telepon: "", subjek: "Penawaran Kerja Sama", pesan: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendErr, setSendErr] = useState("");

  const validate = () => {
    const e: Record<string, string> = {};
    if (form.nama.trim().length < 3) e.nama = "Nama lengkap minimal 3 karakter.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Format email tidak valid.";
    if (!/^[0-9+\-\s]{9,15}$/.test(form.telepon.trim())) e.telepon = "Nomor telepon tidak valid (9–15 digit).";
    if (!form.subjek) e.subjek = "Pilih subjek pesan.";
    if (form.pesan.trim().length < 10) e.pesan = "Pesan minimal 10 karakter.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSending(true);
    setSendErr("");
    const ok = await addPesan(form);
    setSending(false);
    if (ok) {
      setSent(true);
      setForm({ nama: "", email: "", telepon: "", subjek: "Penawaran Kerja Sama", pesan: "" });
      setTimeout(() => setSent(false), 6000);
    } else {
      setSendErr("Gagal mengirim pesan. Periksa koneksi Anda lalu coba lagi.");
    }
  };

  const inputCls = (err?: string) => `w-full rounded-xl border px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:ring-2 focus:ring-emerald-500/30 ${err ? "border-red-300 bg-red-50/50" : "border-slate-300 bg-white focus:border-emerald-500"}`;

  return (
    <div>
      {sent && (
        <div className="animate-fadeIn mb-4 flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
          <CheckCircle2 className="h-5 w-5 shrink-0" /> Pesan Anda berhasil dikirim. Tim kami akan menghubungi Anda segera.
        </div>
      )}
      {sendErr && (
        <div className="animate-fadeIn mb-4 flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          <X className="h-5 w-5 shrink-0" /> {sendErr}
        </div>
      )}
      <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-[13px] font-bold text-slate-700">Nama Lengkap *</label>
          <input value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} placeholder="Nama lengkap Anda" className={inputCls(errors.nama)} />
          {errors.nama && <p className="mt-1 text-xs font-medium text-red-600">{errors.nama}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-[13px] font-bold text-slate-700">Email *</label>
          <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="nama@email.com" className={inputCls(errors.email)} />
          {errors.email && <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-[13px] font-bold text-slate-700">Nomor Telepon *</label>
          <input value={form.telepon} onChange={(e) => setForm({ ...form, telepon: e.target.value })} placeholder="0812-3456-7890" className={inputCls(errors.telepon)} />
          {errors.telepon && <p className="mt-1 text-xs font-medium text-red-600">{errors.telepon}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-[13px] font-bold text-slate-700">Subjek *</label>
          <select value={form.subjek} onChange={(e) => setForm({ ...form, subjek: e.target.value })} className={inputCls(errors.subjek)}>
            <option>Penawaran Kerja Sama</option><option>Konsultasi Teknis</option><option>Konsultasi Survei Kelayakan</option><option>Informasi Karier</option><option>Lainnya</option>
          </select>
          {errors.subjek && <p className="mt-1 text-xs font-medium text-red-600">{errors.subjek}</p>}
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-[13px] font-bold text-slate-700">Pesan *</label>
          <textarea value={form.pesan} onChange={(e) => setForm({ ...form, pesan: e.target.value })} rows={compact ? 3 : 4} placeholder="Tulis pesan Anda di sini..." className={inputCls(errors.pesan)} />
          {errors.pesan && <p className="mt-1 text-xs font-medium text-red-600">{errors.pesan}</p>}
        </div>
        <div className="sm:col-span-2">
          <button type="submit" disabled={sending} className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-navy-700 disabled:opacity-60"><Send className="h-4 w-4" /> {sending ? "Mengirim..." : "Kirim Pesan"}</button>
          <p className="mt-3 text-xs text-slate-500">Pesan Anda tersimpan dengan aman di database dan dapat dilihat di CMS Admin → Pesan Masuk.</p>
        </div>
      </form>
    </div>
  );
}

export default function PublicApp() {
  const { layanan, proyek, berita, isLoading, dataError, refreshData } = useStore();
  const [page, setPage] = useState<PageId>("beranda");
  const [detail, setDetail] = useState<{ type: "layanan" | "proyek" | "berita"; item: any } | null>(null);
  const [proyekTab, setProyekTab] = useState("Semua");
  const [search, setSearch] = useState("");
  const [filterKat, setFilterKat] = useState("Semua");

  const go = (p: PageId) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); };

  const filteredProyek = useMemo(() => proyek.filter(p => (proyekTab === "Semua" || p.status === proyekTab) && (p.nama + p.lokasi + p.kategori).toLowerCase().includes(search.toLowerCase())), [proyek, proyekTab, search]);
  const filteredLayanan = useMemo(() => layanan.filter(l => (filterKat === "Semua" || l.kategori === filterKat) && (l.judul + l.deskripsi).toLowerCase().includes(search.toLowerCase())), [layanan, filterKat, search]);
  const filteredBerita = useMemo(() => berita.filter(b => b.status === "Terbit" && (filterKat === "Semua" || b.kategori === filterKat) && (b.judul + b.ringkasan).toLowerCase().includes(search.toLowerCase())), [berita, filterKat, search]);
  const kategoriLayanan = ["Semua", ...Array.from(new Set(layanan.map(l => l.kategori)))];
  const kategoriBerita = ["Semua", ...Array.from(new Set(berita.map(b => b.kategori)))];

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <SimulationBanner />
      <Header page={page} go={go} />
      {isLoading && (
        <div className="border-b border-slate-200 bg-white px-4 py-2.5 text-center text-[13px] font-semibold text-slate-500">Memuat data...</div>
      )}
      {dataError && !isLoading && (
        <div className="border-b border-red-200 bg-red-50 px-4 py-2.5 text-center text-[13px] font-semibold text-red-700">
          {dataError}{" "}
          <button onClick={() => void refreshData()} className="underline underline-offset-2 hover:text-red-900">Muat ulang</button>
        </div>
      )}

      {page === "beranda" && (
        <main className="animate-fadeIn">
          <Hero go={go} />

          {/* Komitmen */}
          <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <SectionHead kicker="Nilai untuk Perusahaan" title="Komitmen Keunggulan di Setiap Operasi" desc="Empat pilar yang menjadi fondasi setiap keputusan dan layanan kami di seluruh wilayah operasi." />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: Zap, bg: "bg-blue-50 text-blue-600", t: "Inovasi Energi", d: "Percepatan fasilitas jaringan dengan solusi dan inovasi yang tepat." },
                { icon: ShieldCheck, bg: "bg-amber-50 text-amber-600", t: "Keselamatan Kerja", d: "Standar keselamatan tertinggi untuk melindungi setiap tenaga kerja yang terlibat." },
                { icon: Leaf, bg: "bg-emerald-50 text-emerald-600", t: "Keberlanjutan", d: "Keberlanjutan untuk memastikan pembangunan yang berdampak jangka panjang." },
                { icon: Users, bg: "bg-orange-50 text-orange-600", t: "Pemberdayaan", d: "Perluasan akses energi untuk memberdayakan masyarakat di wilayah terpencil." },
              ].map((c) => (
                <div key={c.t} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg">
                  <span className={`grid h-12 w-12 place-items-center rounded-xl ${c.bg}`}><c.icon className="h-6 w-6" /></span>
                  <h3 className="mt-4 font-bold text-navy-900">{c.t}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-600">{c.d}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Tentang ringkas */}
          <section className="border-y border-slate-200 bg-white">
            <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
              <div>
                <SectionHead kicker="Company Profile & Features" title="Tentang Kami" desc="PT. Sorong Energi Tbk. menghadirkan solusi energi inovatif dan berkelanjutan melalui infrastruktur, inovasi, dan kolaborasi. Kami berkomitmen menyediakan energi yang kompetitif untuk masa depan Indonesia." />
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-slate-50 p-5"><p className="text-3xl font-extrabold text-navy-900">120<span className="text-emerald-600">+</span></p><p className="mt-1 text-xs font-semibold text-slate-500">MW Kapasitas Energi</p></div>
                  <div className="rounded-2xl bg-slate-50 p-5"><p className="text-3xl font-extrabold text-navy-900">5<span className="text-emerald-600">WKS</span></p><p className="mt-1 text-xs font-semibold text-slate-500">Wilayah Operasi Strategis</p></div>
                </div>
                <button onClick={() => go("tentang")} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-3 text-sm font-bold text-white hover:bg-navy-700">Selengkapnya <ArrowRight className="h-4 w-4" /></button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <img src={IMG.plant1} alt="Infrastruktur energi" className="h-64 w-full rounded-2xl object-cover shadow-lg sm:h-80" />
                <div className="space-y-4">
                  <img src={IMG.coast2} alt="Wilayah operasi" className="h-36 w-full rounded-2xl object-cover shadow-lg sm:h-44" />
                  <div className="rounded-2xl bg-navy-900 p-5 text-white">
                    <Globe2 className="h-6 w-6 text-emerald-400" />
                    <p className="mt-2 text-sm font-bold">Wilayah Operasi</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">Sorong, Manokwari, Jayapura & kawasan Papua Barat Daya</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Layanan */}
          <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHead kicker="Solusi Energi Kami" title="Layanan Kami" />
              <button onClick={() => go("layanan")} className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 hover:gap-2.5 transition-all">Lihat Semua Layanan <ArrowRight className="h-4 w-4" /></button>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {layanan.slice(0, 4).map((l) => <LayananCard key={l.id} item={l} onClick={() => setDetail({ type: "layanan", item: l })} />)}
            </div>
          </section>

          {/* Proyek */}
          <section className="border-y border-slate-200 bg-white">
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <SectionHead kicker="Proyek Portfolio" title="Proyek Utama" />
                <button onClick={() => go("proyek")} className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 hover:gap-2.5 transition-all">Lihat Semua Proyek <ArrowRight className="h-4 w-4" /></button>
              </div>
              <div className="mt-6 flex gap-2 border-b border-slate-200">
                {["Semua", "Perencanaan", "Dalam Pengerjaan", "Selesai"].map((t) => (
                  <button key={t} onClick={() => setProyekTab(t)} className={`border-b-2 px-4 py-3 text-sm font-bold transition ${proyekTab === t ? "border-emerald-600 text-navy-900" : "border-transparent text-slate-500 hover:text-slate-800"}`}>{t}</button>
                ))}
              </div>
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {(proyekTab === "Semua" ? proyek : proyek.filter(p => p.status === proyekTab)).slice(0, 4).map((p) => <ProyekCard key={p.id} item={p} onClick={() => setDetail({ type: "proyek", item: p })} />)}
              </div>
            </div>
          </section>

          {/* ESG */}
          <section className="relative overflow-hidden">
            <img src={IMG.coast1} alt="Keberlanjutan" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-linear-to-r from-navy-950/85 via-navy-900/60 to-transparent" />
            <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
              <div className="flex flex-col justify-center">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-400">Sustainability</p>
                <h2 className="mt-2 text-4xl font-extrabold text-white sm:text-5xl">ESG</h2>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-slate-200">Komitmen kami terhadap lingkungan, sosial, dan tata kelola yang baik dalam setiap proyek yang kami jalankan.</p>
                <button onClick={() => go("keberlanjutan")} className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-500">Jelajahi Keberlanjutan <ArrowRight className="h-4 w-4" /></button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="overflow-hidden rounded-2xl bg-white shadow-xl">
                  <img src={IMG.coast2} alt="Pelestarian Lingkungan" className="h-32 w-full object-cover" />
                  <div className="p-5"><h3 className="font-bold text-navy-900">Pelestarian Lingkungan</h3><p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">Pelestarian keanekaragaman hayati dan rehabilitasi lahan pasca operasi.</p></div>
                </div>
                <div className="overflow-hidden rounded-2xl bg-white shadow-xl sm:mt-8">
                  <img src={IMG.sunset} alt="Keselamatan Kerja" className="h-32 w-full object-cover" />
                  <div className="p-5"><h3 className="font-bold text-navy-900">Keselamatan & Kesehatan Kerja</h3><p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">Standar K3 tertinggi untuk melindungi setiap insan perusahaan.</p></div>
                </div>
              </div>
            </div>
          </section>

          {/* Berita */}
          <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHead kicker="Berita & Artikel" title="Berita Terbaru" />
              <button onClick={() => go("berita")} className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 hover:gap-2.5 transition-all">Lihat Semua Berita <ArrowRight className="h-4 w-4" /></button>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {berita.filter(b => b.status === "Terbit").slice(0, 3).map((b) => <BeritaCard key={b.id} item={b} onClick={() => setDetail({ type: "berita", item: b })} />)}
            </div>
          </section>

          {/* Kontak */}
          <section className="border-t border-slate-200 bg-white">
            <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-5 lg:px-8">
              <div className="lg:col-span-2">
                <SectionHead kicker="Hubungi Kami" title="Kontak & Umpan Balik" desc="Sampaikan pertanyaan, penawaran kerja sama, atau konsultasi teknis melalui formulir berikut." />
                <ul className="mt-6 space-y-4 text-sm">
                  <li className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 text-emerald-600" /><span><b className="text-navy-900">PT. Sorong Energi Tbk.</b><br /><span className="text-slate-600">Jl. Jenderal Sudirman No. 88, Sorong, Papua Barat Daya</span></span></li>
                  <li className="flex gap-3"><Mail className="mt-0.5 h-5 w-5 text-emerald-600" /><span className="text-slate-600">admin@sorongenergi.example.id</span></li>
                  <li className="flex gap-3"><Phone className="mt-0.5 h-5 w-5 text-emerald-600" /><span className="text-slate-600">(0951) 322-5555</span></li>
                  <li className="flex gap-3"><Clock className="mt-0.5 h-5 w-5 text-emerald-600" /><span className="text-slate-600">Senin–Jumat, 08.00–17.00 WIB</span></li>
                </ul>
              </div>
              <div className="lg:col-span-3"><ContactForm /></div>
            </div>
          </section>
        </main>
      )}

      {page === "tentang" && (
        <main className="animate-fadeIn">
          <PageHero title="Tentang Kami" desc="PT. Sorong Energi Tbk. menyediakan solusi energi berkelanjutan melalui infrastruktur, inovasi, dan kolaborasi." img={IMG.coast3} />
          <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <SectionHead kicker="Profil Perusahaan" title="Profil Perusahaan" />
                <p className="mt-4 text-[15px] leading-relaxed text-slate-600">PT. Sorong Energi Tbk. menyediakan solusi energi berkelanjutan melalui infrastruktur, inovasi, dan kolaborasi. Berdiri di Sorong, Papua Barat Daya, perusahaan berkomitmen menghadirkan energi yang andal, terjangkau, dan ramah lingkungan untuk mendukung pembangunan nasional.</p>
                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200 bg-white p-6">
                    <Target className="h-6 w-6 text-emerald-600" /><h3 className="mt-3 font-bold text-navy-900">Sejarah Perusahaan</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-slate-600">Perusahaan terus mengembangkan portofolio energi berkelanjutan melalui pengembangan infrastruktur dan kemitraan strategis sejak 2010.</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-6">
                    <Eye className="h-6 w-6 text-emerald-600" /><h3 className="mt-3 font-bold text-navy-900">Visi dan Misi Perusahaan</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-slate-600">Menyediakan energi yang kompetitif dengan memperhatikan aspek lingkungan, sosial, dan ekonomi secara seimbang.</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-6">
                    <Building2 className="h-6 w-6 text-emerald-600" /><h3 className="mt-3 font-bold text-navy-900">Misi dan Nilai Perusahaan</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-slate-600">Menyediakan energi yang kompetitif untuk masa depan Indonesia dengan integritas dan tanggung jawab penuh.</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-6">
                    <HeartHandshake className="h-6 w-6 text-emerald-600" /><h3 className="mt-3 font-bold text-navy-900">Budaya Perusahaan</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-slate-600">Budaya kerja berorientasi pada pencapaian, pembelajaran berkelanjutan, dan penciptaan nilai bersama.</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <img src={IMG.plant2} alt="Fasilitas perusahaan" className="h-72 w-full rounded-3xl object-cover shadow-xl" />
                <div className="grid grid-cols-3 gap-4">
                  {[["120+", "MW Kapasitas"], ["6", "Proyek Aktif"], ["350+", "Tenaga Kerja"]].map(([v, l]) => (
                    <div key={l} className="rounded-2xl bg-navy-900 p-5 text-center text-white"><p className="text-2xl font-extrabold">{v}</p><p className="mt-1 text-[11px] text-slate-300">{l}</p></div>
                  ))}
                </div>
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
                  <h3 className="font-bold text-navy-900">Nilai Perusahaan</h3>
                  <ul className="mt-3 space-y-2 text-[13px] text-slate-700">
                    <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" /> Inovasi — terus berinovasi untuk solusi terbaik.</li>
                    <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" /> Keselamatan — keselamatan adalah prioritas utama.</li>
                    <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" /> Tanggung Jawab — bertanggung jawab kepada pemangku kepentingan.</li>
                    <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" /> Nilai Bersama — menciptakan manfaat bersama bagi masyarakat.</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="mt-14 rounded-3xl bg-navy-900 p-8 text-white sm:p-10">
              <div className="grid items-center gap-8 lg:grid-cols-2">
                <div>
                  <h2 className="text-2xl font-extrabold sm:text-3xl">Mari Berkolaborasi</h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-300">PT. Sorong Energi Tbk. membuka peluang kolaborasi dengan pemerintah, swasta, dan masyarakat untuk membangun masa depan energi Indonesia yang berkelanjutan.</p>
                  <button onClick={() => go("kontak")} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-500">Hubungi Kami <ArrowRight className="h-4 w-4" /></button>
                </div>
                <img src={IMG.coast4} alt="Kolaborasi" className="h-56 w-full rounded-2xl object-cover" />
              </div>
            </div>
          </section>
        </main>
      )}

      {page === "layanan" && (
        <main className="animate-fadeIn">
          <PageHero title="Layanan" desc="Solusi energi terintegrasi untuk pengembangan, infrastruktur, dan pengelolaan energi yang berkelanjutan." img={IMG.solar3} />
          <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 sm:max-w-sm">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari layanan..." className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20" />
              </div>
              <div className="flex flex-wrap gap-2">
                {kategoriLayanan.map((k) => <button key={k} onClick={() => setFilterKat(k)} className={`rounded-full px-4 py-2 text-[13px] font-bold transition ${filterKat === k ? "bg-navy-900 text-white" : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300"}`}>{k}</button>)}
              </div>
            </div>
            <p className="mt-5 text-sm text-slate-500">Menampilkan <b className="text-navy-900">{filteredLayanan.length}</b> layanan</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredLayanan.map((l) => <LayananCard key={l.id} item={l} onClick={() => setDetail({ type: "layanan", item: l })} />)}
            </div>
            {filteredLayanan.length === 0 && <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">Tidak ada layanan yang cocok dengan pencarian Anda.</div>}
          </section>
        </main>
      )}

      {page === "proyek" && (
        <main className="animate-fadeIn">
          <PageHero title="Proyek" desc="Portofolio proyek energi yang sedang direncanakan, dikerjakan, dan telah selesai di seluruh wilayah operasi." img={IMG.solar1} />
          <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 sm:max-w-sm">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari proyek atau lokasi..." className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20" />
              </div>
              <div className="flex flex-wrap gap-2">
                {["Semua", "Perencanaan", "Dalam Pengerjaan", "Selesai"].map((t) => <button key={t} onClick={() => setProyekTab(t)} className={`rounded-full px-4 py-2 text-[13px] font-bold transition ${proyekTab === t ? "bg-navy-900 text-white" : "bg-white text-slate-600 border border-slate-200"}`}>{t}</button>)}
              </div>
            </div>
            <p className="mt-5 text-sm text-slate-500">Menampilkan <b className="text-navy-900">{filteredProyek.length}</b> proyek</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProyek.map((p) => <ProyekCard key={p.id} item={p} onClick={() => setDetail({ type: "proyek", item: p })} />)}
            </div>
            {filteredProyek.length === 0 && <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">Tidak ada proyek yang cocok.</div>}
          </section>
        </main>
      )}

      {page === "keberlanjutan" && (
        <main className="animate-fadeIn">
          <PageHero title="Keberlanjutan" desc="Komitmen terhadap keberlanjutan untuk masa depan — lingkungan, sosial, dan tata kelola (ESG)." img={IMG.coast1} />
          <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <SectionHead kicker="Keberlanjutan untuk Masa Depan" title="Komitmen terhadap Keberlanjutan" desc="Kami mengintegrasikan prinsip ESG dalam setiap tahap operasional, dari perencanaan hingga dekomisioning." />
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {[
                { icon: Leaf, t: "Lingkungan", d: "Pelestarian lingkungan melalui efisiensi energi, pengurangan emisi, dan rehabilitasi lahan. Target penurunan intensitas emisi 30% pada 2030.", img: IMG.coast2 },
                { icon: Users, t: "Sosial", d: "Pemberdayaan masyarakat melalui program elektrifikasi desa, pelatihan kerja, dan dukungan UMKM lokal di wilayah operasi.", img: IMG.sunset },
                { icon: ShieldCheck, t: "Tata Kelola", d: "Transparansi, akuntabilitas, dan kepatuhan terhadap peraturan perundang-undangan dalam setiap keputusan perusahaan.", img: IMG.plant1 },
              ].map((c) => (
                <div key={c.t} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <img src={c.img} alt={c.t} className="h-44 w-full object-cover" />
                  <div className="p-6"><span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-600"><c.icon className="h-6 w-6" /></span><h3 className="mt-3 font-bold text-navy-900">{c.t}</h3><p className="mt-2 text-[13px] leading-relaxed text-slate-600">{c.d}</p></div>
                </div>
              ))}
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[["-32%", "Penurunan Emisi CO₂"], ["18%", "Penghematan Energi"], ["12", "Desa Terelektrik"], ["0", "Kecelakaan Berat"]].map(([v, l]) => (
                <div key={l} className="rounded-2xl bg-navy-900 p-6 text-center text-white"><p className="text-3xl font-extrabold text-emerald-400">{v}</p><p className="mt-1 text-xs text-slate-300">{l}</p></div>
              ))}
            </div>
            <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-8">
              <h3 className="flex items-center gap-2 font-bold text-navy-900"><TrendingUp className="h-5 w-5 text-emerald-600" /> Target Keberlanjutan 2030</h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {["500 MWp kapasitas energi terbarukan", "Net Zero Emission untuk operasi inti", "100% desa di wilayah operasi terelektrik"].map((t) => (
                  <div key={t} className="flex gap-3 rounded-xl bg-slate-50 p-4 text-[13px] font-semibold text-slate-700"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />{t}</div>
                ))}
              </div>
            </div>
          </section>
        </main>
      )}

      {page === "berita" && (
        <main className="animate-fadeIn">
          <PageHero title="Berita dan Artikel" desc="Informasi terbaru, wawasan industri, dan cerita dari lapangan oleh tim PT. Sorong Energi Tbk." img={IMG.sunrise} />
          <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 sm:max-w-sm">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari berita..." className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20" />
              </div>
              <div className="flex flex-wrap gap-2">
                {kategoriBerita.map((k) => <button key={k} onClick={() => setFilterKat(k)} className={`rounded-full px-4 py-2 text-[13px] font-bold transition ${filterKat === k ? "bg-navy-900 text-white" : "bg-white text-slate-600 border border-slate-200"}`}>{k}</button>)}
              </div>
            </div>
            <p className="mt-5 text-sm text-slate-500">Menampilkan <b className="text-navy-900">{filteredBerita.length}</b> artikel terbit</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredBerita.map((b) => <BeritaCard key={b.id} item={b} onClick={() => setDetail({ type: "berita", item: b })} />)}
            </div>
            {filteredBerita.length === 0 && <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">Tidak ada berita yang cocok.</div>}
          </section>
        </main>
      )}

      {page === "kontak" && (
        <main className="animate-fadeIn">
          <PageHero title="Kontak" desc="Hubungi kami untuk penawaran kerja sama, konsultasi teknis, atau informasi lainnya." img={IMG.coast3} />
          <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-5">
              <div className="space-y-5 lg:col-span-2">
                <SectionHead kicker="Info Kontak" title="Kantor Pusat" />
                <div className="space-y-4">
                  {[
                    { icon: MapPin, t: "Alamat", d: "Jl. Jenderal Sudirman No. 88, Sorong, Papua Barat Daya 98414" },
                    { icon: Mail, t: "Email", d: "admin@sorongenergi.example.id" },
                    { icon: Phone, t: "Telepon", d: "(0951) 322-5555" },
                    { icon: Clock, t: "Jam Operasional", d: "Senin–Jumat, 08.00–17.00 WIB" },
                  ].map((c) => (
                    <div key={c.t} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-600"><c.icon className="h-5 w-5" /></span>
                      <div><p className="text-sm font-bold text-navy-900">{c.t}</p><p className="mt-0.5 text-[13px] text-slate-600">{c.d}</p></div>
                    </div>
                  ))}
                </div>
                <div className="rounded-2xl bg-navy-900 p-6 text-white">
                  <Award className="h-6 w-6 text-emerald-400" />
                  <p className="mt-2 font-bold">Respons Cepat</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-slate-300">Tim kami berkomitmen merespons setiap pesan dalam 1×24 jam kerja pada hari kerja.</p>
                </div>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-3">
                <h3 className="text-lg font-extrabold text-navy-900">Formulir Kontak</h3>
                <p className="mt-1 text-[13px] text-slate-500">Isi formulir berikut dengan data yang valid. * Wajib diisi.</p>
                <div className="mt-5"><ContactForm /></div>
              </div>
            </div>
          </section>
        </main>
      )}

      <Footer go={go} />

      {detail && detail.type === "layanan" && (
        <DetailModal title={detail.item.judul} img={detail.item.gambar} onClose={() => setDetail(null)}>
          <div className="flex flex-wrap gap-2"><span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">{detail.item.kategori}</span><StatusBadge status={detail.item.status} /></div>
          <p className="mt-4 text-[15px] font-semibold leading-relaxed text-slate-800">{detail.item.deskripsi}</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">{detail.item.detail}</p>
          <button onClick={() => { setDetail(null); go("kontak"); }} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-500">Diskusikan Kebutuhan Anda <ArrowUpRight className="h-4 w-4" /></button>
        </DetailModal>
      )}
      {detail && detail.type === "proyek" && (
        <DetailModal title={detail.item.nama} img={detail.item.gambar} onClose={() => setDetail(null)}>
          <div className="flex flex-wrap items-center gap-2"><StatusBadge status={detail.item.status} /><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">{detail.item.kategori}</span></div>
          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-slate-50 p-3"><p className="text-[11px] font-bold uppercase text-slate-400">Lokasi</p><p className="mt-1 text-[13px] font-bold text-navy-900">{detail.item.lokasi}</p></div>
            <div className="rounded-xl bg-slate-50 p-3"><p className="text-[11px] font-bold uppercase text-slate-400">Kapasitas</p><p className="mt-1 text-[13px] font-bold text-navy-900">{detail.item.kapasitas}</p></div>
            <div className="rounded-xl bg-slate-50 p-3"><p className="text-[11px] font-bold uppercase text-slate-400">Tahun</p><p className="mt-1 text-[13px] font-bold text-navy-900">{detail.item.tahun}</p></div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">{detail.item.deskripsi}</p>
          <button onClick={() => { setDetail(null); go("kontak"); }} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-3 text-sm font-bold text-white hover:bg-navy-700">Tanya tentang Proyek Ini <ChevronRight className="h-4 w-4" /></button>
        </DetailModal>
      )}
      {detail && detail.type === "berita" && (
        <DetailModal title={detail.item.judul} img={detail.item.gambar} onClose={() => setDetail(null)}>
          <p className="flex items-center gap-2 text-xs font-medium text-slate-500"><Calendar className="h-4 w-4" />{detail.item.tanggal} • {detail.item.penulis} • {detail.item.kategori}</p>
          <p className="mt-4 text-[15px] font-semibold leading-relaxed text-slate-800">{detail.item.ringkasan}</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">{detail.item.isi}</p>
          <p className="mt-5 rounded-xl bg-amber-50 px-4 py-3 text-xs font-semibold text-amber-800">Artikel ini merupakan data simulasi akademik.</p>
        </DetailModal>
      )}
    </div>
  );
}
