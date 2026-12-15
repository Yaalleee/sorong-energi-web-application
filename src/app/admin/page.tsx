"use client";
import { DataProvider } from "@/lib/store";
import AdminApp from "@/components/AdminApp";

export default function AdminPage() {
  return (
    <DataProvider>
      <AdminApp />
    </DataProvider>
  );
}
