import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Supabase browser client (anon / publishable key).
 *
 * Hanya menggunakan NEXT_PUBLIC_SUPABASE_URL dan
 * NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY. Service Role Key tidak pernah
 * digunakan di frontend. Client dibuat secara lazy (singleton) dan
 * hanya dipanggil dari kode client-side (event/effect), bukan saat
 * render server, sehingga tidak memicu hydration mismatch.
 */

export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
export const supabasePublishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabasePublishableKey);

let client: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  if (!client) {
    client = createClient(supabaseUrl as string, supabasePublishableKey as string, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      },
    });
  }
  return client;
}
