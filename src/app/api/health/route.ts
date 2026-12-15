import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

/**
 * Pemeriksaan koneksi Supabase.
 * Response hanya berisi status generik (ok/configured) dan tidak pernah
 * menyertakan URL proyek, API key, atau detail error internal.
 */
export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !publishableKey) {
    return Response.json(
      { ok: false, mode: "supabase", configured: false },
      { status: 503 },
    );
  }

  try {
    const supabase = createClient(url, publishableKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { error } = await supabase.from("layanan").select("id", { count: "exact", head: true });
    if (error) {
      return Response.json({ ok: false, mode: "supabase", configured: true }, { status: 503 });
    }
    return Response.json({ ok: true, mode: "supabase", configured: true });
  } catch {
    return Response.json({ ok: false, mode: "supabase", configured: true }, { status: 503 });
  }
}
