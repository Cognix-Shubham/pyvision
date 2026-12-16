"use client";

import * as React from "react";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import { createSupabaseBrowserClient } from "./client";
import type { UserProfileSummary } from "./server";

export interface AuthContextValue {
  isDemoMode: boolean;
  loading: boolean;
  user: User | null;
  profile: UserProfileSummary | null;
  signOut: () => Promise<void>;
  refreshSession: () => Promise<void>;
}

const AuthContext = React.createContext<AuthContextValue>({
  isDemoMode: true,
  loading: false,
  user: null,
  profile: null,
  signOut: async () => {},
  refreshSession: async () => {},
});

async function fetchSessionAndProfile(supabase: SupabaseClient): Promise<{
  user: User | null;
  profile: UserProfileSummary | null;
}> {
  const {
    data: { user: activeUser },
  } = await supabase.auth.getUser();

  if (!activeUser) {
    return { user: null, profile: null };
  }

  const { data: profileRow } = await supabase
    .from("profiles")
    .select(
      "id, full_name, email, role, learning_level, total_xp, current_streak, longest_streak, last_activity_date"
    )
    .eq("id", activeUser.id)
    .maybeSingle();

  return {
    user: activeUser,
    profile: (profileRow as UserProfileSummary | null) ?? null,
  };
}

export function AuthSessionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [supabase] = React.useState(() => createSupabaseBrowserClient());
  const isDemoMode = supabase === null;

  const [loading, setLoading] = React.useState(!isDemoMode);
  const [user, setUser] = React.useState<User | null>(null);
  const [profile, setProfile] = React.useState<UserProfileSummary | null>(null);

  const refreshSession = React.useCallback(async () => {
    if (!supabase) return;
    const next = await fetchSessionAndProfile(supabase);
    setUser(next.user);
    setProfile(next.profile);
    setLoading(false);
  }, [supabase]);

  React.useEffect(() => {
    if (!supabase) return;

    let cancelled = false;

    fetchSessionAndProfile(supabase).then((next) => {
      if (cancelled) return;
      setUser(next.user);
      setProfile(next.profile);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      fetchSessionAndProfile(supabase).then((next) => {
        if (cancelled) return;
        setUser(next.user);
        setProfile(next.profile);
        setLoading(false);
      });
    });

    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, [supabase]);

  const signOut = React.useCallback(async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
  }, [supabase]);

  const value = React.useMemo<AuthContextValue>(
    () => ({
      isDemoMode,
      loading,
      user,
      profile,
      signOut,
      refreshSession,
    }),
    [isDemoMode, loading, user, profile, signOut, refreshSession]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return React.useContext(AuthContext);
}
