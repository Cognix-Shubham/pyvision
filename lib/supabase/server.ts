import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import { isSupabaseConfigured } from "@/lib/env";

export interface UserProfileSummary {
  id: string;
  full_name: string;
  email: string;
  role: "student" | "admin";
  learning_level: "beginner" | "intermediate";
  total_xp: number;
  current_streak: number;
  longest_streak: number;
  last_activity_date?: string | null;
}

export async function createSupabaseServerClient(): Promise<SupabaseClient | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const cookieStore = await cookies();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!.trim();

  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Called inside a Server Component where setting cookies is a no-op;
          // proxy.ts handles session cookie refreshes on requests.
        }
      },
    },
  });
}

export async function getServerAuthContext(): Promise<{
  isDemoMode: boolean;
  user: User | null;
  profile: UserProfileSummary | null;
}> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { isDemoMode: true, user: null, profile: null };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { isDemoMode: false, user: null, profile: null };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select(
      "id, full_name, email, role, learning_level, total_xp, current_streak, longest_streak, last_activity_date"
    )
    .eq("id", user.id)
    .maybeSingle();

  return {
    isDemoMode: false,
    user,
    profile: (profile as UserProfileSummary | null) ?? null,
  };
}
