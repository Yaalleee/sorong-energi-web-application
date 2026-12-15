import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "PT. Sorong Energi Tbk. — Menggerakkan Energi, Membangun Masa Depan",
  description: "Situs korporat PT. Sorong Energi Tbk. (Data Simulasi Akademik) — solusi energi inovatif dan berkelanjutan untuk Indonesia.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body className="bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
