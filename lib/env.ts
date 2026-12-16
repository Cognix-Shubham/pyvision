/**
 * Checks whether Supabase public environment variables are configured.
 * When missing, PyVision runs in honest Demo Mode without pretending auth or persistence works.
 */
export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!url || !key) return false;
  if (url.includes("your-project-id") || key.includes("your-supabase-anon-key")) {
    return false;
  }
  return true;
}
