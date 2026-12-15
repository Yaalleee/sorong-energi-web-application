import { pgTable, uuid, varchar, text, timestamp, integer } from "drizzle-orm/pg-core";

/**
 * Skema database sesuai struktur aktual Supabase (PostgreSQL).
 * Aplikasi mengakses data melalui Supabase Client (@supabase/supabase-js)
 * dari browser dengan RLS aktif; definisi Drizzle ini hanya dokumentasi
 * struktur tabel dan tidak di-push secara otomatis.
 *
 * Catatan tabel profiles:
 * - profiles.id adalah UUID yang sama dengan auth.users.id (bukan
 *   defaultRandom), dan kolom role menentukan hak administrator
 *   (divalidasi aplikasi + fungsi public.is_admin() pada RLS).
 * - Kolom email/nama mengikuti pola profiles Supabase pada umumnya.
 *   Jika tabel aktual tidak memiliki salah satu kolom tersebut, hapus
 *   baris terkait; kolom wajib adalah id dan role.
 * - Field tanggal pada berita/pesan_masuk mengikuti data aplikasi
 *   (disimpan sebagai string tanggal). Aplikasi selalu memformatnya
 *   ke format Indonesia saat ditampilkan.
 */

export const layanan = pgTable("layanan", {
  id: uuid("id").defaultRandom().primaryKey(),
  judul: varchar("judul", { length: 255 }).notNull(),
  kategori: varchar("kategori", { length: 100 }).notNull(),
  deskripsi: text("deskripsi").notNull(),
  detail: text("detail"),
  gambar: text("gambar"),
  status: varchar("status", { length: 20 }).default("Aktif"),
  ikon: varchar("ikon", { length: 50 }).default("Zap"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const proyek = pgTable("proyek", {
  id: uuid("id").defaultRandom().primaryKey(),
  nama: varchar("nama", { length: 255 }).notNull(),
  lokasi: varchar("lokasi", { length: 255 }).notNull(),
  kategori: varchar("kategori", { length: 100 }).notNull(),
  status: varchar("status", { length: 30 }).default("Perencanaan"),
  kapasitas: varchar("kapasitas", { length: 50 }),
  tahun: varchar("tahun", { length: 10 }),
  deskripsi: text("deskripsi"),
  gambar: text("gambar"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const berita = pgTable("berita", {
  id: uuid("id").defaultRandom().primaryKey(),
  judul: varchar("judul", { length: 255 }).notNull(),
  kategori: varchar("kategori", { length: 100 }).notNull(),
  tanggal: varchar("tanggal", { length: 50 }),
  ringkasan: text("ringkasan").notNull(),
  isi: text("isi"),
  gambar: text("gambar"),
  penulis: varchar("penulis", { length: 100 }).default("Tim Redaksi"),
  status: varchar("status", { length: 20 }).default("Draf"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const pesanMasuk = pgTable("pesan_masuk", {
  id: uuid("id").defaultRandom().primaryKey(),
  nama: varchar("nama", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  telepon: varchar("telepon", { length: 30 }),
  subjek: varchar("subjek", { length: 255 }).notNull(),
  pesan: text("pesan").notNull(),
  tanggal: varchar("tanggal", { length: 50 }),
  status: varchar("status", { length: 20 }).default("Belum Dibaca"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const profiles = pgTable("profiles", {
  id: uuid("id").primaryKey(),
  email: varchar("email", { length: 255 }),
  nama: varchar("nama", { length: 255 }),
  role: varchar("role", { length: 20 }).notNull().default("user"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type LayananRow = typeof layanan.$inferSelect;
export type ProyekRow = typeof proyek.$inferSelect;
export type BeritaRow = typeof berita.$inferSelect;
export type PesanRow = typeof pesanMasuk.$inferSelect;
export type ProfileRow = typeof profiles.$inferSelect;
