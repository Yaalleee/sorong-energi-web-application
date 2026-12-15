"use client";
import { useMemo, useState } from "react";
import { Zap, LayoutDashboard, Layers, FolderKanban, Newspaper, Inbox, LogOut, Search, Plus, Pencil, Trash2, X, Eye, CheckCircle2, ShieldAlert, ArrowLeft, RefreshCw, Mail, Phone, Calendar, ChevronRight, Lock, User, AlertCircle, Loader2 } from "lucide-react";
import { useStore } from "@/lib/store";
import { IMG, Layanan, Proyek, Berita } from "@/lib/data";
import { Logo } from "./chrome";
import NextLink from "next/link";

type Tab = "dashboard" | "layanan" | "proyek" | "berita" | "pesan";

const inputCls = "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 placeholder:text-slate-400";
const inputErrorCls = "w-full rounded-xl border border-red-300 bg-red-50/50 px-4 py-2.5 text-sm outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 placeholder:text-slate-400";
const labelCls = "mb-1.5 block text-[13px] font-bold text-slate-700";
const errorCls = "mt-1 text-xs font-medium text-red-600";

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-90 flex items-end justify-center bg-navy-950/70 backdrop-blur-sm sm:items-center sm:p-4" onClick={onClose}>
      <div className="animate-fadeUp max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-4">
          <h3 className="font-extrabold text-navy-900">{title}</h3>
          <button onClick={onClose} className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 hover:bg-slate-200"><X className="h-4 w-4" /></button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

function Confirm({ msg, onYes, onNo }: { msg: string; onYes: () => void; onNo: () => void }) {
  return (
    <div className="fixed inset-0 z-100 grid place-items-center bg-navy-950/70 backdrop-blur-sm p-4">
      <div className="animate-fadeUp w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-red-50 text-red-600"><Trash2 className="h-6 w-6" /></span>
        <p className="mt-4 text-sm font-semibold text-slate-700">{msg}</p>
        <div className="mt-5 flex gap-3">
          <button onClick={onNo} className="flex-1 rounded-xl border border-slate-300 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50">Batal</button>
          <button onClick={onYes} className="flex-1 rounded-xl bg-red-600 py-3 text-sm font-bold text-white hover:bg-red-700">Ya, Hapus</button>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, sub, icon: Icon, color }: { label: string; value: number; sub: string; icon: any; color: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div><p className="text-[12px] font-bold uppercase tracking-wide text-slate-500">{label}</p><p className="mt-1 text-3xl font-extrabold text-navy-900">{value}</p><p className="mt-1 text-[12px] font-semibold text-emerald-600">{sub}</p></div>
        <span className={`grid h-11 w-11 place-items-center rounded-xl ${color}`}><Icon className="h-5 w-5" /></span>
      </div>
    </div>
  );
}

export default function AdminApp() {
  const store = useStore();
  const { layanan, proyek, berita, pesan, isLoggedIn, login, logout, resetData, isHydrated, isLoading, dataError, userEmail } = store;
  const [tab, setTab] = useState<Tab>("dashboard");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginErr, setLoginErr] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Semua");
  const [editing, setEditing] = useState<any>(null);
  const [formType, setFormType] = useState<"layanan" | "proyek" | "berita" | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [confirmType, setConfirmType] = useState<string>("");
  const [viewPesan, setViewPesan] = useState<any>(null);
  const [toast, setToast] = useState("");

  const notify = (m: string) => { setToast(m); setTimeout(() => setToast(""), 3500); };

  const doLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    const err = await login(email, password);
    setIsLoggingIn(false);
    if (!err) { setLoginErr(""); setPassword(""); notify("Selamat datang, Admin!"); }
    else setLoginErr(err);
  };

  const unread = pesan.filter(p => p.status === "Belum Dibaca").length;

  const menu = [
    { id: "dashboard" as Tab, label: "Dashboard", icon: LayoutDashboard },
    { id: "layanan" as Tab, label: "Kelola Layanan", icon: Layers },
    { id: "proyek" as Tab, label: "Kelola Proyek", icon: FolderKanban },
    { id: "berita" as Tab, label: "Kelola Berita", icon: Newspaper },
    { id: "pesan" as Tab, label: "Pesan Masuk", icon: Inbox, badge: unread },
  ];

  // Forms
  const [fLayanan, setFLayanan] = useState<Omit<Layanan, "id">>({ judul: "", kategori: "Energi Terbarukan", deskripsi: "", detail: "", gambar: IMG.solar1, status: "Aktif", ikon: "Zap" });
  const [fProyek, setFProyek] = useState<Omit<Proyek, "id">>({ nama: "", lokasi: "", kategori: "Energi Terbarukan", status: "Perencanaan", kapasitas: "", tahun: "2026", deskripsi: "", gambar: IMG.solar2 });
  const [fBerita, setFBerita] = useState<Omit<Berita, "id">>({ judul: "", kategori: "Energi Terbarukan", tanggal: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }), ringkasan: "", isi: "", gambar: IMG.sunrise, penulis: "Tim Redaksi", status: "Draf" });
  
  // Form validation errors
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const openAdd = (type: "layanan" | "proyek" | "berita") => {
    setEditing(null); setFormType(type); setFormErrors({});
    if (type === "layanan") setFLayanan({ judul: "", kategori: "Energi Terbarukan", deskripsi: "", detail: "", gambar: IMG.solar1, status: "Aktif", ikon: "Zap" });
    if (type === "proyek") setFProyek({ nama: "", lokasi: "", kategori: "Energi Terbarukan", status: "Perencanaan", kapasitas: "", tahun: "2026", deskripsi: "", gambar: IMG.solar2 });
    if (type === "berita") setFBerita({ judul: "", kategori: "Energi Terbarukan", tanggal: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }), ringkasan: "", isi: "", gambar: IMG.sunrise, penulis: "Tim Redaksi", status: "Draf" });
  };
  const openEdit = (type: "layanan" | "proyek" | "berita", item: any) => {
    setEditing(item); setFormType(type); setFormErrors({});
    if (type === "layanan") setFLayanan(item);
    if (type === "proyek") setFProyek(item);
    if (type === "berita") setFBerita(item);
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (formType === "layanan") {
      if (!fLayanan.judul.trim()) errors.judul = "Judul layanan wajib diisi.";
      if (!fLayanan.deskripsi.trim()) errors.deskripsi = "Deskripsi singkat wajib diisi.";
    }
    if (formType === "proyek") {
      if (!fProyek.nama.trim()) errors.nama = "Nama proyek wajib diisi.";
      if (!fProyek.lokasi.trim()) errors.lokasi = "Lokasi proyek wajib diisi.";
    }
    if (formType === "berita") {
      if (!fBerita.judul.trim()) errors.judul = "Judul berita wajib diisi.";
      if (!fBerita.ringkasan.trim()) errors.ringkasan = "Ringkasan berita wajib diisi.";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const saveForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    let ok = false;
    let msg = "";
    if (formType === "layanan") {
      if (editing) { ok = await store.updateLayanan({ ...fLayanan, id: editing.id }); msg = "Layanan berhasil diperbarui."; }
      else { ok = await store.addLayanan(fLayanan); msg = "Layanan baru berhasil ditambahkan."; }
    }
    if (formType === "proyek") {
      if (editing) { ok = await store.updateProyek({ ...fProyek, id: editing.id }); msg = "Proyek berhasil diperbarui."; }
      else { ok = await store.addProyek(fProyek); msg = "Proyek baru berhasil ditambahkan."; }
    }
    if (formType === "berita") {
      if (editing) { ok = await store.updateBerita({ ...fBerita, id: editing.id }); msg = "Berita berhasil diperbarui."; }
      else { ok = await store.addBerita(fBerita); msg = "Berita baru berhasil ditambahkan."; }
    }
    setIsSubmitting(false);
    if (ok) { notify(msg); setFormType(null); setEditing(null); }
    else notify("Gagal menyimpan data. Periksa koneksi Anda lalu coba lagi.");
  };

  const doDelete = async () => {
    let ok = false;
    if (confirmType === "layanan") ok = await store.deleteLayanan(confirmId!);
    if (confirmType === "proyek") ok = await store.deleteProyek(confirmId!);
    if (confirmType === "berita") ok = await store.deleteBerita(confirmId!);
    if (confirmType === "pesan") ok = await store.deletePesan(confirmId!);
    setConfirmId(null);
    notify(ok ? "Data berhasil dihapus." : "Gagal menghapus data. Periksa koneksi Anda lalu coba lagi.");
  };

  const filteredLayanan = useMemo(() => layanan.filter(l => (filter === "Semua" || l.status === filter) && (l.judul + l.kategori).toLowerCase().includes(search.toLowerCase())), [layanan, search, filter]);
  const filteredProyek = useMemo(() => proyek.filter(p => (filter === "Semua" || p.status === filter) && (p.nama + p.lokasi).toLowerCase().includes(search.toLowerCase())), [proyek, search, filter]);
  const filteredBerita = useMemo(() => berita.filter(b => (filter === "Semua" || b.status === filter) && (b.judul + b.kategori).toLowerCase().includes(search.toLowerCase())), [berita, search, filter]);
  const filteredPesan = useMemo(() => pesan.filter(p => (filter === "Semua" || p.status === filter) && (p.nama + p.email + p.subjek).toLowerCase().includes(search.toLowerCase())), [pesan, search, filter]);

  // Render loading state during hydration to match server HTML (login page)
  if (!isHydrated || (isLoggedIn && isLoading)) {
    return (
      <div className="min-h-screen bg-[#F1F5F9]">
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-center text-[11px] font-semibold text-amber-800 sm:text-xs">
          <ShieldAlert className="mr-1 inline h-3.5 w-3.5" /> DATA SIMULASI AKADEMIK — CMS ini adalah simulasi untuk keperluan akademik.
        </div>
        <div className="mx-auto grid min-h-[calc(100vh-40px)] max-w-6xl items-center gap-0 overflow-hidden p-4 sm:p-6">
          <div className="animate-fadeUp grid overflow-hidden rounded-3xl bg-white shadow-2xl lg:grid-cols-2">
            <div className="relative hidden min-h-[560px] lg:block">
              <img src={IMG.coast1} alt="Energi Indonesia" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-navy-950/95 via-navy-900/60 to-navy-900/30" />
              <div className="relative flex h-full flex-col justify-between p-10">
                <Logo light />
                <div>
                  <span className="inline-flex rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-white">Energi untuk Indonesia</span>
                  <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white">Kelola Informasi Publik,<br />Secara Terstruktur dan Aman</h2>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">Portal administrasi untuk mengelola konten situs web PT. Sorong Energi Tbk. secara terpusat dan aman.</p>
                  <p className="mt-6 text-[11px] text-slate-400">Prototipe Simulasi Akademik — Sorong Energi Tbk.</p>
                </div>
              </div>
            </div>
            <div className="p-8 sm:p-12">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-emerald-600">Staff Internal</p>
              <h1 className="mt-2 text-2xl font-extrabold text-navy-900 sm:text-3xl">Portal Administrator</h1>
              <p className="mt-2 text-sm text-slate-500">Masuk untuk mengelola konten situs web.</p>
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3 text-slate-500">
                  <div className="h-5 w-5 animate-spin border-2 border-emerald-600 border-t-transparent rounded-full" />
                  <span>Memuat sesi...</span>
                </div>
              </div>
              <NextLink href="/" className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-bold text-slate-600 hover:text-navy-900"><ArrowLeft className="h-4 w-4" /> Kembali ke Situs Publik</NextLink>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#F1F5F9]">
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-center text-[11px] font-semibold text-amber-800 sm:text-xs">
          <ShieldAlert className="mr-1 inline h-3.5 w-3.5" /> DATA SIMULASI AKADEMIK — CMS ini adalah simulasi untuk keperluan akademik.
        </div>
        <div className="mx-auto grid min-h-[calc(100vh-40px)] max-w-6xl items-center gap-0 overflow-hidden p-4 sm:p-6">
          <div className="animate-fadeUp grid overflow-hidden rounded-3xl bg-white shadow-2xl lg:grid-cols-2">
            <div className="relative hidden min-h-[560px] lg:block">
              <img src={IMG.coast1} alt="Energi Indonesia" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-navy-950/95 via-navy-900/60 to-navy-900/30" />
              <div className="relative flex h-full flex-col justify-between p-10">
                <Logo light />
                <div>
                  <span className="inline-flex rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-white">Energi untuk Indonesia</span>
                  <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white">Kelola Informasi Publik,<br />Secara Terstruktur dan Aman</h2>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">Portal administrasi untuk mengelola konten situs web PT. Sorong Energi Tbk. secara terpusat dan aman.</p>
                  <p className="mt-6 text-[11px] text-slate-400">Prototipe Simulasi Akademik — Sorong Energi Tbk.</p>
                </div>
              </div>
            </div>
            <div className="p-8 sm:p-12">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-emerald-600">Staff Internal</p>
              <h1 className="mt-2 text-2xl font-extrabold text-navy-900 sm:text-3xl">Portal Administrator</h1>
              <p className="mt-2 text-sm text-slate-500">Masuk untuk mengelola konten situs web.</p>
              <form onSubmit={doLogin} className="mt-8 space-y-4">
                <div>
                  <label className={labelCls}>Email</label>
                  <div className="relative"><User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@sorongenergi.example.id" className={`${inputCls} pl-10`} /></div>
                </div>
                <div>
                  <label className={labelCls}>Kata Sandi</label>
                  <div className="relative"><Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input type={showPass ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className={`${inputCls} pl-10 pr-16`} /><button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500 hover:text-slate-800">{showPass ? "Sembunyi" : "Tampilkan"}</button></div>
                </div>
                {loginErr && <p className="rounded-xl bg-red-50 px-4 py-3 text-[13px] font-semibold text-red-700">{loginErr}</p>}
                <button type="submit" disabled={isLoggingIn} className="w-full rounded-xl bg-navy-900 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-navy-700 disabled:opacity-60">{isLoggingIn ? "Memproses..." : "Masuk"}</button>
              </form>
              <NextLink href="/" className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-bold text-slate-600 hover:text-navy-900"><ArrowLeft className="h-4 w-4" /> Kembali ke Situs Publik</NextLink>
            </div>
          </div>
        </div>
        {toast && <div className="fixed bottom-5 left-1/2 z-110 -translate-x-1/2 rounded-full bg-navy-900 px-5 py-3 text-sm font-bold text-white shadow-2xl animate-fadeUp">{toast}</div>}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F1F5F9]">
      <div className="flex">
        {/* Sidebar */}
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-navy-900 text-slate-300 lg:flex">
          <div className="border-b border-white/10 p-5"><Logo light /></div>
          <nav className="flex-1 space-y-1 overflow-y-auto p-4">
            <p className="px-3 pb-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-slate-500">Menu Utama</p>
            {menu.map((m) => (
              <button key={m.id} onClick={() => { setTab(m.id); setSearch(""); setFilter("Semua"); }} className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-[13.5px] font-semibold transition ${tab === m.id ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/30" : "hover:bg-white/5 hover:text-white"}`}>
                <m.icon className="h-[18px] w-[18px]" />{m.label}
                {m.badge ? <span className="ml-auto rounded-full bg-amber-400 px-2 py-0.5 text-[11px] font-extrabold text-navy-900">{m.badge}</span> : null}
              </button>
            ))}
          </nav>
          <div className="border-t border-white/10 p-4">
            <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-600 text-sm font-extrabold text-white">A</span>
              <div className="min-w-0"><p className="truncate text-[13px] font-bold text-white">Administrator</p><p className="truncate text-[11px] text-slate-400">{userEmail ?? "admin@sorongenergi.example.id"}</p></div>
            </div>
            <button onClick={logout} className="mt-3 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-[13.5px] font-semibold transition hover:bg-red-500/10 hover:text-red-300"><LogOut className="h-[18px] w-[18px]" /> Keluar</button>
          </div>
        </aside>

        {/* Main */}
        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-40 flex items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <div className="lg:hidden"><Logo /></div>
              <div className="hidden lg:block">
                <h1 className="text-lg font-extrabold capitalize text-navy-900">{tab === "pesan" ? "Pesan Masuk" : tab === "dashboard" ? "Dashboard" : `Kelola ${tab}`}</h1>
                <p className="text-[12px] text-slate-500">CMS Administrator — Simulasi Akademik</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <NextLink href="/" className="hidden rounded-lg border border-slate-200 px-4 py-2 text-[13px] font-bold text-slate-700 hover:bg-slate-50 sm:block">Lihat Situs Publik</NextLink>
              <button onClick={async () => { const ok = await resetData(); notify(ok ? "Data berhasil dimuat ulang dari database." : "Gagal memuat ulang data. Periksa koneksi Anda lalu coba lagi."); }} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-[13px] font-bold text-slate-700 hover:bg-slate-50"><RefreshCw className="h-4 w-4" /><span className="hidden sm:inline">Atur Ulang Data</span></button>
              <button onClick={logout} className="grid h-9 w-9 place-items-center rounded-lg bg-navy-900 text-white lg:hidden"><LogOut className="h-4 w-4" /></button>
            </div>
          </header>

          {/* Mobile tabs */}
          <div className="flex gap-2 overflow-x-auto border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
            {menu.map((m) => <button key={m.id} onClick={() => setTab(m.id)} className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-[13px] font-bold ${tab === m.id ? "bg-navy-900 text-white" : "bg-slate-100 text-slate-600"}`}><m.icon className="h-4 w-4" />{m.label}{m.badge ? ` (${m.badge})` : ""}</button>)}
          </div>

          <main className="animate-fadeIn px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            {dataError && <p className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] font-semibold text-red-700">{dataError}</p>}
            {tab === "dashboard" && (
              <div>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  <StatCard label="Total Layanan" value={layanan.length} sub={`${layanan.filter(l => l.status === "Aktif").length} layanan aktif`} icon={Layers} color="bg-blue-50 text-blue-600" />
                  <StatCard label="Total Proyek" value={proyek.length} sub={`${proyek.filter(p => p.status === "Selesai").length} proyek selesai`} icon={FolderKanban} color="bg-emerald-50 text-emerald-600" />
                  <StatCard label="Total Berita" value={berita.length} sub={`${berita.filter(b => b.status === "Terbit").length} artikel terbit`} icon={Newspaper} color="bg-violet-50 text-violet-600" />
                  <StatCard label="Pesan Masuk" value={pesan.length} sub={`${unread} pesan belum dibaca`} icon={Inbox} color="bg-amber-50 text-amber-600" />
                </div>

                <div className="mt-6 grid gap-6 xl:grid-cols-3">
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
                    <div className="flex items-center justify-between"><h3 className="font-extrabold text-navy-900">Pesan Masuk Terbaru</h3><button onClick={() => setTab("pesan")} className="text-[13px] font-bold text-emerald-700 hover:underline">Lihat Semua</button></div>
                    <div className="mt-4 overflow-x-auto">
                      <table className="w-full min-w-[520px] text-left text-[13px]">
                        <thead><tr className="border-b border-slate-100 text-[11px] uppercase tracking-wide text-slate-400"><th className="py-2 pr-4">Pengirim</th><th className="py-2 pr-4">Subjek</th><th className="py-2 pr-4">Tanggal</th><th className="py-2">Status</th></tr></thead>
                        <tbody>
                          {pesan.slice(0, 4).map((p) => (
                            <tr key={p.id} className="border-b border-slate-50 hover:bg-slate-50/60">
                              <td className="py-3 pr-4 font-bold text-navy-900">{p.nama}</td><td className="py-3 pr-4 text-slate-600">{p.subjek}</td><td className="py-3 pr-4 text-slate-500">{p.tanggal}</td>
                              <td className="py-3"><span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${p.status === "Belum Dibaca" ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-600"}`}>{p.status}</span></td>
                            </tr>
                          ))}
                          {pesan.length === 0 && <tr><td colSpan={4} className="py-8 text-center text-slate-400">Belum ada pesan masuk.</td></tr>}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                      <h3 className="font-extrabold text-navy-900">Aksi Cepat</h3>
                      <div className="mt-4 grid gap-2">
                        <button onClick={() => openAdd("layanan")} className="flex items-center gap-2 rounded-xl bg-navy-900 px-4 py-3 text-[13px] font-bold text-white hover:bg-navy-700"><Plus className="h-4 w-4" /> Tambah Layanan</button>
                        <button onClick={() => openAdd("proyek")} className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-[13px] font-bold text-white hover:bg-emerald-500"><Plus className="h-4 w-4" /> Tambah Proyek</button>
                        <button onClick={() => openAdd("berita")} className="flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-3 text-[13px] font-bold text-slate-700 hover:bg-slate-50"><Plus className="h-4 w-4" /> Tambah Berita</button>
                      </div>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                      <h3 className="font-extrabold text-navy-900">Aktivitas Terkini</h3>
                      <ul className="mt-4 space-y-3 text-[13px] text-slate-600">
                        <li className="flex gap-2.5"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> {proyek.filter(p => p.status === "Dalam Pengerjaan").length} proyek sedang dikerjakan.</li>
                        <li className="flex gap-2.5"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> {berita.filter(b => b.status === "Terbit").length} artikel telah terbit di situs publik.</li>
                        <li className="flex gap-2.5"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> Data tersimpan otomatis di database Supabase.</li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-[13px] font-medium text-amber-800">
                  <ShieldAlert className="mr-1.5 inline h-4 w-4" /> Seluruh data pada CMS ini adalah <b>data simulasi akademik</b> yang tersimpan di database Supabase. Perubahan data langsung tersimpan di server dan dapat diakses dari perangkat lain setelah masuk sebagai administrator.
                </div>
              </div>
            )}

            {tab === "layanan" && (
              <div>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="relative flex-1 sm:max-w-sm"><Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari layanan..." className={`${inputCls} pl-10`} /></div>
                  <div className="flex gap-2">
                    <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold"><option>Semua</option><option>Aktif</option><option>Nonaktif</option></select>
                    <button onClick={() => openAdd("layanan")} className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-500"><Plus className="h-4 w-4" /> Tambah Layanan</button>
                  </div>
                </div>
                <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[720px] text-left text-[13px]">
                      <thead><tr className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500"><th className="px-5 py-3.5">Layanan</th><th className="px-5 py-3.5">Kategori</th><th className="px-5 py-3.5">Status</th><th className="px-5 py-3.5 text-right">Aksi</th></tr></thead>
                      <tbody>
                        {filteredLayanan.map((l) => (
                          <tr key={l.id} className="border-t border-slate-100 hover:bg-slate-50/60">
                            <td className="px-5 py-4"><div className="flex items-center gap-3"><img src={l.gambar} alt="" className="h-11 w-16 rounded-lg object-cover" /><div><p className="font-bold text-navy-900">{l.judul}</p><p className="max-w-[320px] truncate text-[12px] text-slate-500">{l.deskripsi}</p></div></div></td>
                            <td className="px-5 py-4 text-slate-600">{l.kategori}</td>
                            <td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${l.status === "Aktif" ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600"}`}>{l.status}</span></td>
                            <td className="px-5 py-4"><div className="flex justify-end gap-1.5">
                              <button onClick={() => openEdit("layanan", l)} className="grid h-8 w-8 place-items-center rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100" title="Ubah"><Pencil className="h-4 w-4" /></button>
                              <button onClick={() => { setConfirmId(l.id); setConfirmType("layanan"); }} className="grid h-8 w-8 place-items-center rounded-lg bg-red-50 text-red-600 hover:bg-red-100" title="Hapus"><Trash2 className="h-4 w-4" /></button>
                            </div></td>
                          </tr>
                        ))}
                        {filteredLayanan.length === 0 && <tr><td colSpan={4} className="px-5 py-10 text-center text-slate-400">Tidak ada data layanan.</td></tr>}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {tab === "proyek" && (
              <div>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="relative flex-1 sm:max-w-sm"><Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari proyek..." className={`${inputCls} pl-10`} /></div>
                  <div className="flex gap-2">
                    <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold"><option>Semua</option><option>Perencanaan</option><option>Dalam Pengerjaan</option><option>Selesai</option></select>
                    <button onClick={() => openAdd("proyek")} className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-500"><Plus className="h-4 w-4" /> Tambah Proyek</button>
                  </div>
                </div>
                <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left text-[13px]">
                      <thead><tr className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500"><th className="px-5 py-3.5">Proyek</th><th className="px-5 py-3.5">Lokasi</th><th className="px-5 py-3.5">Kapasitas</th><th className="px-5 py-3.5">Status</th><th className="px-5 py-3.5 text-right">Aksi</th></tr></thead>
                      <tbody>
                        {filteredProyek.map((p) => (
                          <tr key={p.id} className="border-t border-slate-100 hover:bg-slate-50/60">
                            <td className="px-5 py-4"><div className="flex items-center gap-3"><img src={p.gambar} alt="" className="h-11 w-16 rounded-lg object-cover" /><div><p className="font-bold text-navy-900">{p.nama}</p><p className="text-[12px] text-slate-500">{p.kategori} • {p.tahun}</p></div></div></td>
                            <td className="px-5 py-4 text-slate-600">{p.lokasi}</td><td className="px-5 py-4 font-semibold text-slate-700">{p.kapasitas}</td>
                            <td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${p.status === "Selesai" ? "bg-emerald-100 text-emerald-800" : p.status === "Dalam Pengerjaan" ? "bg-blue-100 text-blue-800" : "bg-amber-100 text-amber-800"}`}>{p.status}</span></td>
                            <td className="px-5 py-4"><div className="flex justify-end gap-1.5">
                              <button onClick={() => openEdit("proyek", p)} className="grid h-8 w-8 place-items-center rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100"><Pencil className="h-4 w-4" /></button>
                              <button onClick={() => { setConfirmId(p.id); setConfirmType("proyek"); }} className="grid h-8 w-8 place-items-center rounded-lg bg-red-50 text-red-600 hover:bg-red-100"><Trash2 className="h-4 w-4" /></button>
                            </div></td>
                          </tr>
                        ))}
                        {filteredProyek.length === 0 && <tr><td colSpan={5} className="px-5 py-10 text-center text-slate-400">Tidak ada data proyek.</td></tr>}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {tab === "berita" && (
              <div>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="relative flex-1 sm:max-w-sm"><Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari berita..." className={`${inputCls} pl-10`} /></div>
                  <div className="flex gap-2">
                    <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold"><option>Semua</option><option>Terbit</option><option>Draf</option></select>
                    <button onClick={() => openAdd("berita")} className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-500"><Plus className="h-4 w-4" /> Tambah Berita</button>
                  </div>
                </div>
                <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left text-[13px]">
                      <thead><tr className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500"><th className="px-5 py-3.5">Berita</th><th className="px-5 py-3.5">Kategori</th><th className="px-5 py-3.5">Tanggal</th><th className="px-5 py-3.5">Status</th><th className="px-5 py-3.5 text-right">Aksi</th></tr></thead>
                      <tbody>
                        {filteredBerita.map((b) => (
                          <tr key={b.id} className="border-t border-slate-100 hover:bg-slate-50/60">
                            <td className="px-5 py-4"><div className="flex items-center gap-3"><img src={b.gambar} alt="" className="h-11 w-16 rounded-lg object-cover" /><div><p className="max-w-[340px] truncate font-bold text-navy-900">{b.judul}</p><p className="text-[12px] text-slate-500">{b.penulis}</p></div></div></td>
                            <td className="px-5 py-4 text-slate-600">{b.kategori}</td><td className="px-5 py-4 text-slate-600">{b.tanggal}</td>
                            <td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${b.status === "Terbit" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>{b.status}</span></td>
                            <td className="px-5 py-4"><div className="flex justify-end gap-1.5">
                              <button onClick={() => openEdit("berita", b)} className="grid h-8 w-8 place-items-center rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100"><Pencil className="h-4 w-4" /></button>
                              <button onClick={() => { setConfirmId(b.id); setConfirmType("berita"); }} className="grid h-8 w-8 place-items-center rounded-lg bg-red-50 text-red-600 hover:bg-red-100"><Trash2 className="h-4 w-4" /></button>
                            </div></td>
                          </tr>
                        ))}
                        {filteredBerita.length === 0 && <tr><td colSpan={5} className="px-5 py-10 text-center text-slate-400">Tidak ada data berita.</td></tr>}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {tab === "pesan" && (
              <div>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="relative flex-1 sm:max-w-sm"><Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari nama, email, subjek..." className={`${inputCls} pl-10`} /></div>
                  <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold"><option>Semua</option><option>Belum Dibaca</option><option>Sudah Dibaca</option></select>
                </div>
                <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[820px] text-left text-[13px]">
                      <thead><tr className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500"><th className="px-5 py-3.5">Pengirim</th><th className="px-5 py-3.5">Subjek</th><th className="px-5 py-3.5">Tanggal</th><th className="px-5 py-3.5">Status</th><th className="px-5 py-3.5 text-right">Aksi</th></tr></thead>
                      <tbody>
                        {filteredPesan.map((p) => (
                          <tr key={p.id} className={`border-t border-slate-100 hover:bg-slate-50/60 ${p.status === "Belum Dibaca" ? "bg-amber-50/40" : ""}`}>
                            <td className="px-5 py-4"><p className="font-bold text-navy-900">{p.nama}</p><p className="text-[12px] text-slate-500">{p.email}</p></td>
                            <td className="px-5 py-4 text-slate-700">{p.subjek}</td><td className="px-5 py-4 text-slate-500">{p.tanggal}</td>
                            <td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${p.status === "Belum Dibaca" ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-600"}`}>{p.status}</span></td>
                            <td className="px-5 py-4"><div className="flex justify-end gap-1.5">
                              <button onClick={() => { setViewPesan(p); void store.updatePesanStatus(p.id, "Sudah Dibaca"); }} className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100" title="Lihat"><Eye className="h-4 w-4" /></button>
                              <button onClick={() => { setConfirmId(p.id); setConfirmType("pesan"); }} className="grid h-8 w-8 place-items-center rounded-lg bg-red-50 text-red-600 hover:bg-red-100" title="Hapus"><Trash2 className="h-4 w-4" /></button>
                            </div></td>
                          </tr>
                        ))}
                        {filteredPesan.length === 0 && <tr><td colSpan={5} className="px-5 py-10 text-center text-slate-400">Belum ada pesan masuk.</td></tr>}
                      </tbody>
                    </table>
                  </div>
                </div>
                <p className="mt-4 text-[12px] text-slate-500">Pesan dikirim dari formulir kontak situs publik dan tersimpan di database. Klik ikon mata untuk membaca pesan.</p>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Form Modals */}
      {formType === "layanan" && (
        <Modal title={editing ? "Ubah Layanan" : "Tambah Layanan"} onClose={() => { setFormType(null); setFormErrors({}); }}>
          <form onSubmit={saveForm} className="space-y-4">
            <div>
              <label className={labelCls}>Judul Layanan *</label>
              <input value={fLayanan.judul} onChange={(e) => setFLayanan({ ...fLayanan, judul: e.target.value })} placeholder="Contoh: Pengembangan Energi" className={formErrors.judul ? inputErrorCls : inputCls} />
              {formErrors.judul && <p className={errorCls}>{formErrors.judul}</p>}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className={labelCls}>Kategori</label><select value={fLayanan.kategori} onChange={(e) => setFLayanan({ ...fLayanan, kategori: e.target.value })} className={inputCls}><option>Energi Terbarukan</option><option>Infrastruktur</option><option>Konsultasi</option><option>Teknologi</option><option>Pemberdayaan</option></select></div>
              <div><label className={labelCls}>Status</label><select value={fLayanan.status} onChange={(e) => setFLayanan({ ...fLayanan, status: e.target.value as any })} className={inputCls}><option>Aktif</option><option>Nonaktif</option></select></div>
            </div>
            <div>
              <label className={labelCls}>Deskripsi Singkat *</label>
              <textarea value={fLayanan.deskripsi} onChange={(e) => setFLayanan({ ...fLayanan, deskripsi: e.target.value })} rows={2} className={formErrors.deskripsi ? inputErrorCls : inputCls} />
              {formErrors.deskripsi && <p className={errorCls}>{formErrors.deskripsi}</p>}
            </div>
            <div><label className={labelCls}>Detail Layanan</label><textarea value={fLayanan.detail} onChange={(e) => setFLayanan({ ...fLayanan, detail: e.target.value })} rows={3} className={inputCls} /></div>
            <div><label className={labelCls}>URL Gambar</label><input value={fLayanan.gambar} onChange={(e) => setFLayanan({ ...fLayanan, gambar: e.target.value })} className={inputCls} /></div>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => { setFormType(null); setFormErrors({}); }} className="flex-1 rounded-xl border border-slate-300 py-3 text-sm font-bold text-slate-700">Batal</button>
              <button type="submit" disabled={isSubmitting} className="flex-1 rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed">
                {isSubmitting ? <span className="flex items-center justify-center gap-2"><Loader2 className="h-4 w-4 animate-spin" /> Menyimpan...</span> : (editing ? "Simpan Perubahan" : "Tambah Layanan")}
              </button>
            </div>
          </form>
        </Modal>
      )}
      {formType === "proyek" && (
        <Modal title={editing ? "Ubah Proyek" : "Tambah Proyek"} onClose={() => { setFormType(null); setFormErrors({}); }}>
          <form onSubmit={saveForm} className="space-y-4">
            <div>
              <label className={labelCls}>Nama Proyek *</label>
              <input value={fProyek.nama} onChange={(e) => setFProyek({ ...fProyek, nama: e.target.value })} placeholder="Contoh: PLTS Sorong" className={formErrors.nama ? inputErrorCls : inputCls} />
              {formErrors.nama && <p className={errorCls}>{formErrors.nama}</p>}
            </div>
            <div>
              <label className={labelCls}>Lokasi *</label>
              <input value={fProyek.lokasi} onChange={(e) => setFProyek({ ...fProyek, lokasi: e.target.value })} placeholder="Contoh: Sorong, Papua Barat Daya" className={formErrors.lokasi ? inputErrorCls : inputCls} />
              {formErrors.lokasi && <p className={errorCls}>{formErrors.lokasi}</p>}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className={labelCls}>Kategori</label><select value={fProyek.kategori} onChange={(e) => setFProyek({ ...fProyek, kategori: e.target.value })} className={inputCls}><option>Energi Terbarukan</option><option>Infrastruktur</option><option>Teknologi</option><option>Pemberdayaan</option></select></div>
              <div><label className={labelCls}>Status</label><select value={fProyek.status} onChange={(e) => setFProyek({ ...fProyek, status: e.target.value as any })} className={inputCls}><option>Perencanaan</option><option>Dalam Pengerjaan</option><option>Selesai</option></select></div>
              <div><label className={labelCls}>Kapasitas</label><input value={fProyek.kapasitas} onChange={(e) => setFProyek({ ...fProyek, kapasitas: e.target.value })} placeholder="25 MWp" className={inputCls} /></div>
              <div><label className={labelCls}>Tahun</label><input value={fProyek.tahun} onChange={(e) => setFProyek({ ...fProyek, tahun: e.target.value })} className={inputCls} /></div>
            </div>
            <div><label className={labelCls}>Deskripsi</label><textarea value={fProyek.deskripsi} onChange={(e) => setFProyek({ ...fProyek, deskripsi: e.target.value })} rows={3} className={inputCls} /></div>
            <div><label className={labelCls}>URL Gambar</label><input value={fProyek.gambar} onChange={(e) => setFProyek({ ...fProyek, gambar: e.target.value })} className={inputCls} /></div>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => { setFormType(null); setFormErrors({}); }} className="flex-1 rounded-xl border border-slate-300 py-3 text-sm font-bold text-slate-700">Batal</button>
              <button type="submit" disabled={isSubmitting} className="flex-1 rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed">
                {isSubmitting ? <span className="flex items-center justify-center gap-2"><Loader2 className="h-4 w-4 animate-spin" /> Menyimpan...</span> : (editing ? "Simpan Perubahan" : "Tambah Proyek")}
              </button>
            </div>
          </form>
        </Modal>
      )}
      {formType === "berita" && (
        <Modal title={editing ? "Ubah Berita" : "Tambah Berita"} onClose={() => { setFormType(null); setFormErrors({}); }}>
          <form onSubmit={saveForm} className="space-y-4">
            <div>
              <label className={labelCls}>Judul Berita *</label>
              <input value={fBerita.judul} onChange={(e) => setFBerita({ ...fBerita, judul: e.target.value })} className={formErrors.judul ? inputErrorCls : inputCls} />
              {formErrors.judul && <p className={errorCls}>{formErrors.judul}</p>}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className={labelCls}>Kategori</label><select value={fBerita.kategori} onChange={(e) => setFBerita({ ...fBerita, kategori: e.target.value })} className={inputCls}><option>Energi Terbarukan</option><option>Kolaborasi</option><option>Lingkungan</option><option>Efisiensi</option><option>Keselamatan</option><option>Penghargaan</option></select></div>
              <div><label className={labelCls}>Status</label><select value={fBerita.status} onChange={(e) => setFBerita({ ...fBerita, status: e.target.value as any })} className={inputCls}><option>Terbit</option><option>Draf</option></select></div>
              <div><label className={labelCls}>Tanggal</label><input value={fBerita.tanggal} onChange={(e) => setFBerita({ ...fBerita, tanggal: e.target.value })} className={inputCls} /></div>
              <div><label className={labelCls}>Penulis</label><input value={fBerita.penulis} onChange={(e) => setFBerita({ ...fBerita, penulis: e.target.value })} className={inputCls} /></div>
            </div>
            <div>
              <label className={labelCls}>Ringkasan *</label>
              <textarea value={fBerita.ringkasan} onChange={(e) => setFBerita({ ...fBerita, ringkasan: e.target.value })} rows={2} className={formErrors.ringkasan ? inputErrorCls : inputCls} />
              {formErrors.ringkasan && <p className={errorCls}>{formErrors.ringkasan}</p>}
            </div>
            <div><label className={labelCls}>Isi Berita</label><textarea value={fBerita.isi} onChange={(e) => setFBerita({ ...fBerita, isi: e.target.value })} rows={4} className={inputCls} /></div>
            <div><label className={labelCls}>URL Gambar</label><input value={fBerita.gambar} onChange={(e) => setFBerita({ ...fBerita, gambar: e.target.value })} className={inputCls} /></div>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => { setFormType(null); setFormErrors({}); }} className="flex-1 rounded-xl border border-slate-300 py-3 text-sm font-bold text-slate-700">Batal</button>
              <button type="submit" disabled={isSubmitting} className="flex-1 rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed">
                {isSubmitting ? <span className="flex items-center justify-center gap-2"><Loader2 className="h-4 w-4 animate-spin" /> Menyimpan...</span> : (editing ? "Simpan Perubahan" : "Tambah Berita")}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {viewPesan && (
        <Modal title="Detail Pesan Masuk" onClose={() => setViewPesan(null)}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><p className="text-[11px] font-bold uppercase text-slate-400">Nama</p><p className="mt-0.5 font-bold text-navy-900">{viewPesan.nama}</p></div>
              <div><p className="text-[11px] font-bold uppercase text-slate-400">Tanggal</p><p className="mt-0.5 font-semibold text-slate-700">{viewPesan.tanggal}</p></div>
              <div className="flex items-center gap-2"><Mail className="h-4 w-4 text-slate-400" /><span className="text-slate-700">{viewPesan.email}</span></div>
              <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-slate-400" /><span className="text-slate-700">{viewPesan.telepon}</span></div>
            </div>
            <div className="rounded-xl bg-slate-50 p-4"><p className="text-[11px] font-bold uppercase text-slate-400">Subjek</p><p className="mt-1 font-bold text-navy-900">{viewPesan.subjek}</p><p className="mt-3 text-sm leading-relaxed text-slate-700">{viewPesan.pesan}</p></div>
            <div className="flex gap-3"><button onClick={() => setViewPesan(null)} className="flex-1 rounded-xl bg-navy-900 py-3 text-sm font-bold text-white">Tutup</button><a href={`mailto:${viewPesan.email}`} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white">Balas via Email <ChevronRight className="h-4 w-4" /></a></div>
          </div>
        </Modal>
      )}

      {confirmId && <Confirm msg="Apakah Anda yakin ingin menghapus data ini? Tindakan ini tidak dapat dibatalkan." onYes={doDelete} onNo={() => setConfirmId(null)} />}
      {toast && <div className="fixed bottom-5 left-1/2 z-110 -translate-x-1/2 rounded-full bg-navy-900 px-5 py-3 text-sm font-bold text-white shadow-2xl animate-fadeUp flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400" />{toast}</div>}
    </div>
  );
}
