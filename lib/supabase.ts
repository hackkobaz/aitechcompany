// Minimal Supabase REST client (no extra dependency).
// Uses only the publishable (anon) key. Never log or return the key.

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export function isSupabaseConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_KEY);
}

function baseUrl(): string {
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    throw new Error("Supabase is not configured");
  }
  return SUPABASE_URL.replace(/\/$/, "");
}

// Auth service health: needs no tables and no secret key.
export async function supabaseAuthHealth(): Promise<Response> {
  return fetch(`${baseUrl()}/auth/v1/health`, {
    cache: "no-store",
    headers: { apikey: SUPABASE_KEY as string },
  });
}

// PostgREST data access (table queries go through RLS with the publishable key).
export async function supabaseRequest(path: string, init: RequestInit = {}): Promise<Response> {
  return fetch(`${baseUrl()}/rest/v1/${path.replace(/^\//, "")}`, {
    ...init,
    cache: "no-store",
    headers: {
      apikey: SUPABASE_KEY as string,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      Accept: "application/json",
      ...(init.headers ?? {}),
    },
  });
}
