import { isSupabaseConfigured, supabaseAuthHealth } from "@/lib/supabase";

// Connectivity check only: calls the Auth health endpoint, touches no tables.
// Response contains status information only, never keys or secrets.
export async function GET() {
  if (!isSupabaseConfigured()) {
    return Response.json({ configured: false, ok: false }, { status: 503 });
  }
  try {
    const res = await supabaseAuthHealth();
    return Response.json({ configured: true, ok: res.ok, status: res.status });
  } catch {
    return Response.json({ configured: true, ok: false, error: "request_failed" }, { status: 502 });
  }
}
