"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import { Layanan, Proyek, Berita, Pesan } from "./data";
import { getSupabaseClient } from "./supabase";

type Store = {
  layanan: Layanan[]; proyek: Proyek[]; berita: Berita[]; pesan: Pesan[];
  isLoggedIn: boolean; isHydrated: boolean; isLoading: boolean; dataError: string | null;
  userEmail: string | null;
  login: (e: string, p: string) => Promise<string | null>; logout: () => Promise<void>;
  addLayanan: (x: Omit<Layanan, "id">) => Promise<boolean>; updateLayanan: (x: Layanan) => Promise<boolean>; deleteLayanan: (id: string) => Promise<boolean>;
  addProyek: (x: Omit<Proyek, "id">) => Promise<boolean>; updateProyek: (x: Proyek) => Promise<boolean>; deleteProyek: (id: string) => Promise<boolean>;
  addBerita: (x: Omit<Berita, "id">) => Promise<boolean>; updateBerita: (x: Berita) => Promise<boolean>; deleteBerita: (id: string) => Promise<boolean>;
  addPesan: (x: Omit<Pesan, "id" | "tanggal" | "status">) => Promise<boolean>; updatePesanStatus: (id: string, s: Pesan["status"]) => Promise<boolean>; deletePesan: (id: string) => Promise<boolean>;
  resetData: () => Promise<boolean>; refreshData: () => Promise<void>;
};

const Ctx = createContext<Store | null>(null);

const LOAD_ERROR = "Gagal memuat data dari database. Periksa koneksi internet Anda lalu coba lagi.";
const CONFIG_ERROR = "Konfigurasi Supabase belum tersedia. Periksa NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.";

// Format nilai tanggal dari database (ISO date/timestamp atau string
// tampilan) menjadi "14 April 2026" sesuai format yang selama ini
// ditampilkan aplikasi. Nilai non-ISO diteruskan apa adanya.
function formatTanggal(value: string | null | undefined, fallback?: string | null): string {
  const raw = value ?? fallback ?? "";
  const iso = /^(\d{4})-(\d{2})-(\d{2})/.exec(raw);
  if (!raw) return "";
  if (!iso) return raw;
  const date = new Date(Date.UTC(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3])));
  return date.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

type LayananRow = { id: string; judul: string; kategori: string; deskripsi: string; detail: string | null; gambar: string | null; status: string | null; ikon: string | null };
type ProyekRow = { id: string; nama: string; lokasi: string; kategori: string; status: string | null; kapasitas: string | null; tahun: string | null; deskripsi: string | null; gambar: string | null };
type BeritaRow = { id: string; judul: string; kategori: string; tanggal: string | null; ringkasan: string; isi: string | null; gambar: string | null; penulis: string | null; status: string | null };
type PesanRow = { id: string; nama: string; email: string; telepon: string | null; subjek: string; pesan: string; tanggal: string | null; status: string | null; created_at?: string | null };

function mapLayanan(row: LayananRow): Layanan {
  return {
    id: row.id, judul: row.judul ?? "", kategori: row.kategori ?? "", deskripsi: row.deskripsi ?? "",
    detail: row.detail ?? "", gambar: row.gambar ?? "",
    status: row.status === "Nonaktif" ? "Nonaktif" : "Aktif", ikon: row.ikon ?? "Zap",
  };
}
function mapProyek(row: ProyekRow): Proyek {
  const status = row.status === "Dalam Pengerjaan" || row.status === "Selesai" ? row.status : "Perencanaan";
  return {
    id: row.id, nama: row.nama ?? "", lokasi: row.lokasi ?? "", kategori: row.kategori ?? "",
    status, kapasitas: row.kapasitas ?? "", tahun: row.tahun ?? "", deskripsi: row.deskripsi ?? "", gambar: row.gambar ?? "",
  };
}
function mapBerita(row: BeritaRow): Berita {
  return {
    id: row.id, judul: row.judul ?? "", kategori: row.kategori ?? "", tanggal: formatTanggal(row.tanggal),
    ringkasan: row.ringkasan ?? "", isi: row.isi ?? "", gambar: row.gambar ?? "", penulis: row.penulis ?? "Tim Redaksi",
    status: row.status === "Terbit" ? "Terbit" : "Draf",
  };
}
function mapPesan(row: PesanRow): Pesan {
  return {
    id: row.id, nama: row.nama ?? "", email: row.email ?? "", telepon: row.telepon ?? "", subjek: row.subjek ?? "",
    pesan: row.pesan ?? "", tanggal: formatTanggal(row.tanggal, row.created_at ?? null),
    status: row.status === "Sudah Dibaca" ? "Sudah Dibaca" : "Belum Dibaca",
  };
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [layanan, setLayanan] = useState<Layanan[]>([]);
  const [proyek, setProyek] = useState<Proyek[]>([]);
  const [berita, setBerita] = useState<Berita[]>([]);
  const [pesan, setPesan] = useState<Pesan[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [dataError, setDataError] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  const adminRef = useRef(false);
  const authKeyRef = useRef<string | null>(null);
  const isHydratedRef = useRef(false);

  const loadData = useCallback(async (asAdmin: boolean, withLoading: boolean): Promise<boolean> => {
    const supabase = getSupabaseClient();
    if (!supabase) { setDataError(CONFIG_ERROR); return false; }
    if (withLoading) setIsLoading(true);
    try {
      const [layananRes, proyekRes, beritaRes] = await Promise.all([
        supabase.from("layanan").select("*").order("created_at", { ascending: true }),
        supabase.from("proyek").select("*").order("created_at", { ascending: true }),
        supabase.from("berita").select("*").order("created_at", { ascending: true }),
      ]);
      if (layananRes.error || proyekRes.error || beritaRes.error) throw layananRes.error ?? proyekRes.error ?? beritaRes.error;
      setLayanan(((layananRes.data ?? []) as LayananRow[]).map(mapLayanan));
      setProyek(((proyekRes.data ?? []) as ProyekRow[]).map(mapProyek));
      setBerita(((beritaRes.data ?? []) as BeritaRow[]).map(mapBerita));
      if (asAdmin) {
        const pesanRes = await supabase.from("pesan_masuk").select("*").order("created_at", { ascending: true });
        if (pesanRes.error) throw pesanRes.error;
        setPesan(((pesanRes.data ?? []) as PesanRow[]).map(mapPesan));
      } else {
        setPesan([]);
      }
      setDataError(null);
      return true;
    } catch (err) {
      console.error("[Supabase] Gagal memuat data:", err instanceof Error ? err.message : "error tidak diketahui");
      setDataError(LOAD_ERROR);
      return false;
    } finally {
      if (withLoading) setIsLoading(false);
    }
  }, []);

  const checkIsAdmin = useCallback(async (userId: string): Promise<boolean> => {
    const supabase = getSupabaseClient();
    if (!supabase) return false;
    const { data, error } = await supabase.from("profiles").select("role").eq("id", userId).maybeSingle();
    if (error) {
      console.error("[Supabase] Gagal memeriksa profil:", error.message);
      return false;
    }
    return data?.role === "admin";
  }, []);

  const applySession = useCallback(async (session: Session | null) => {
    const key = session?.user?.id ?? "anon";
    if (authKeyRef.current === key) return;
    authKeyRef.current = key;

    if (!session?.user) {
      adminRef.current = false;
      setIsLoggedIn(false);
      setUserEmail(null);
      await loadData(false, !isHydratedRef.current);
      setIsHydrated(true);
      return;
    }

    const isAdmin = await checkIsAdmin(session.user.id);
    if (!isAdmin) {
      const supabase = getSupabaseClient();
      if (supabase) await supabase.auth.signOut();
      adminRef.current = false;
      setIsLoggedIn(false);
      setUserEmail(null);
      authKeyRef.current = "anon";
      await loadData(false, !isHydratedRef.current);
      setIsHydrated(true);
      return;
    }

    adminRef.current = true;
    setIsLoggedIn(true);
    setUserEmail(session.user.email ?? null);
    await loadData(true, !isHydratedRef.current);
    setIsHydrated(true);
  }, [checkIsAdmin, loadData]);

  useEffect(() => { isHydratedRef.current = isHydrated; }, [isHydrated]);

  /* eslint-disable react-hooks/set-state-in-effect -- Intentional hydration-side effect: membaca sesi Supabase setelah mount */
  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      setDataError(CONFIG_ERROR);
      setIsLoading(false);
      setIsHydrated(true);
      return;
    }
    let cancelled = false;
    supabase.auth.getSession().then(({ data }) => {
      if (!cancelled) void applySession(data.session);
    }).catch(() => {
      if (!cancelled) void applySession(null);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "TOKEN_REFRESHED") return;
      void applySession(session);
    });
    return () => { cancelled = true; sub.subscription.unsubscribe(); };
  }, [applySession]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const login: Store["login"] = useCallback(async (email, password) => {
    const supabase = getSupabaseClient();
    if (!supabase) return CONFIG_ERROR;
    const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error || !data.session) return "Email atau kata sandi salah. Silakan periksa kembali.";
    const isAdmin = await checkIsAdmin(data.session.user.id);
    if (!isAdmin) {
      await supabase.auth.signOut();
      return "Akun ini tidak memiliki hak akses administrator.";
    }
    await applySession(data.session);
    return null;
  }, [applySession, checkIsAdmin]);

  const logout = useCallback(async () => {
    const supabase = getSupabaseClient();
    if (supabase) await supabase.auth.signOut().catch(() => undefined);
    await applySession(null);
  }, [applySession]);

  const refreshData = useCallback(async () => {
    await loadData(adminRef.current, false);
  }, [loadData]);

  const resetData = useCallback(async () => loadData(adminRef.current, false), [loadData]);

  const addLayanan: Store["addLayanan"] = async (x) => {
    const supabase = getSupabaseClient();
    if (!supabase) { setDataError(CONFIG_ERROR); return false; }
    const { data, error } = await supabase.from("layanan").insert({ ...x }).select().single();
    if (error || !data) { console.error("[Supabase] Gagal menambah layanan:", error?.message); return false; }
    setLayanan(p => [mapLayanan(data as LayananRow), ...p]);
    return true;
  };
  const updateLayanan: Store["updateLayanan"] = async (x) => {
    const supabase = getSupabaseClient();
    if (!supabase) { setDataError(CONFIG_ERROR); return false; }
    const { id, ...rest } = x;
    const { data, error } = await supabase.from("layanan").update({ ...rest }).eq("id", id).select().single();
    if (error || !data) { console.error("[Supabase] Gagal memperbarui layanan:", error?.message); return false; }
    setLayanan(p => p.map(i => i.id === id ? mapLayanan(data as LayananRow) : i));
    return true;
  };
  const deleteLayanan: Store["deleteLayanan"] = async (id) => {
    const supabase = getSupabaseClient();
    if (!supabase) { setDataError(CONFIG_ERROR); return false; }
    const { error } = await supabase.from("layanan").delete().eq("id", id);
    if (error) { console.error("[Supabase] Gagal menghapus layanan:", error.message); return false; }
    setLayanan(p => p.filter(i => i.id !== id));
    return true;
  };

  const addProyek: Store["addProyek"] = async (x) => {
    const supabase = getSupabaseClient();
    if (!supabase) { setDataError(CONFIG_ERROR); return false; }
    const { data, error } = await supabase.from("proyek").insert({ ...x }).select().single();
    if (error || !data) { console.error("[Supabase] Gagal menambah proyek:", error?.message); return false; }
    setProyek(p => [mapProyek(data as ProyekRow), ...p]);
    return true;
  };
  const updateProyek: Store["updateProyek"] = async (x) => {
    const supabase = getSupabaseClient();
    if (!supabase) { setDataError(CONFIG_ERROR); return false; }
    const { id, ...rest } = x;
    const { data, error } = await supabase.from("proyek").update({ ...rest }).eq("id", id).select().single();
    if (error || !data) { console.error("[Supabase] Gagal memperbarui proyek:", error?.message); return false; }
    setProyek(p => p.map(i => i.id === id ? mapProyek(data as ProyekRow) : i));
    return true;
  };
  const deleteProyek: Store["deleteProyek"] = async (id) => {
    const supabase = getSupabaseClient();
    if (!supabase) { setDataError(CONFIG_ERROR); return false; }
    const { error } = await supabase.from("proyek").delete().eq("id", id);
    if (error) { console.error("[Supabase] Gagal menghapus proyek:", error.message); return false; }
    setProyek(p => p.filter(i => i.id !== id));
    return true;
  };

  const addBerita: Store["addBerita"] = async (x) => {
    const supabase = getSupabaseClient();
    if (!supabase) { setDataError(CONFIG_ERROR); return false; }
    const { data, error } = await supabase.from("berita").insert({ ...x }).select().single();
    if (error || !data) { console.error("[Supabase] Gagal menambah berita:", error?.message); return false; }
    setBerita(p => [mapBerita(data as BeritaRow), ...p]);
    return true;
  };
  const updateBerita: Store["updateBerita"] = async (x) => {
    const supabase = getSupabaseClient();
    if (!supabase) { setDataError(CONFIG_ERROR); return false; }
    const { id, ...rest } = x;
    const { data, error } = await supabase.from("berita").update({ ...rest }).eq("id", id).select().single();
    if (error || !data) { console.error("[Supabase] Gagal memperbarui berita:", error?.message); return false; }
    setBerita(p => p.map(i => i.id === id ? mapBerita(data as BeritaRow) : i));
    return true;
  };
  const deleteBerita: Store["deleteBerita"] = async (id) => {
    const supabase = getSupabaseClient();
    if (!supabase) { setDataError(CONFIG_ERROR); return false; }
    const { error } = await supabase.from("berita").delete().eq("id", id);
    if (error) { console.error("[Supabase] Gagal menghapus berita:", error.message); return false; }
    setBerita(p => p.filter(i => i.id !== id));
    return true;
  };

  const addPesan: Store["addPesan"] = async (x) => {
    const supabase = getSupabaseClient();
    if (!supabase) { setDataError(CONFIG_ERROR); return false; }
    const { error } = await supabase.from("pesan_masuk").insert({
      nama: x.nama, email: x.email, telepon: x.telepon, subjek: x.subjek, pesan: x.pesan,
      tanggal: new Date().toISOString().slice(0, 10), status: "Belum Dibaca",
    });
    if (error) { console.error("[Supabase] Gagal mengirim pesan:", error.message); return false; }
    if (adminRef.current) {
      const { data, error: fetchError } = await supabase.from("pesan_masuk").select("*").order("created_at", { ascending: true });
      if (!fetchError && data) setPesan((data as PesanRow[]).map(mapPesan));
    }
    return true;
  };
  const updatePesanStatus: Store["updatePesanStatus"] = async (id, s) => {
    const supabase = getSupabaseClient();
    if (!supabase) { setDataError(CONFIG_ERROR); return false; }
    const { data, error } = await supabase.from("pesan_masuk").update({ status: s }).eq("id", id).select().single();
    if (error || !data) { console.error("[Supabase] Gagal memperbarui status pesan:", error?.message); return false; }
    setPesan(p => p.map(i => i.id === id ? mapPesan(data as PesanRow) : i));
    return true;
  };
  const deletePesan: Store["deletePesan"] = async (id) => {
    const supabase = getSupabaseClient();
    if (!supabase) { setDataError(CONFIG_ERROR); return false; }
    const { error } = await supabase.from("pesan_masuk").delete().eq("id", id);
    if (error) { console.error("[Supabase] Gagal menghapus pesan:", error.message); return false; }
    setPesan(p => p.filter(i => i.id !== id));
    return true;
  };

  const value: Store = {
    layanan, proyek, berita, pesan, isLoggedIn, isHydrated, isLoading, dataError, userEmail,
    login, logout, refreshData, resetData,
    addLayanan, updateLayanan, deleteLayanan,
    addProyek, updateProyek, deleteProyek,
    addBerita, updateBerita, deleteBerita,
    addPesan, updatePesanStatus, deletePesan,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore harus di dalam DataProvider");
  return v;
}
