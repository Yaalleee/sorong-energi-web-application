"use client";
import { DataProvider } from "@/lib/store";
import PublicApp from "@/components/PublicApp";

export default function HomePage() {
  return (
    <DataProvider>
      <PublicApp />
    </DataProvider>
  );
}
