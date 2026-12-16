import { createSupabaseServerClient, getServerAuthContext } from "./server";

export type PreferredLanguage = "english" | "hinglish" | "hindi";
export type LearningLevel = "beginner" | "intermediate";
export type AppThemePreference = "dark" | "light";

export interface UserSettingsData {
  isDemoMode: boolean;
  email: string | null;
  fullName: string;
  learningLevel: LearningLevel;
  preferredLanguage: PreferredLanguage;
  emailNotifications: boolean;
  streakReminders: boolean;
  theme: AppThemePreference;
}

export async function getServerUserSettings(): Promise<UserSettingsData> {
  const { isDemoMode, user, profile } = await getServerAuthContext();
  if (isDemoMode || !user) {
    return {
      isDemoMode,
      email: null,
      fullName: "Demo Learner",
      learningLevel: "beginner",
      preferredLanguage: "english",
      emailNotifications: true,
      streakReminders: true,
      theme: "dark",
    };
  }

  const supabase = await createSupabaseServerClient();
  let preferredLanguage: PreferredLanguage = "english";
  let emailNotifications = true;
  let streakReminders = true;
  let theme: AppThemePreference = "dark";

  if (supabase) {
    const { data } = await supabase
      .from("user_settings")
      .select("preferred_language, email_notifications, streak_reminders, theme")
      .eq("user_id", user.id)
      .maybeSingle();

    if (data) {
      if (
        data.preferred_language === "english" ||
        data.preferred_language === "hinglish" ||
        data.preferred_language === "hindi"
      ) {
        preferredLanguage = data.preferred_language;
      }
      emailNotifications = Boolean(data.email_notifications);
      streakReminders = Boolean(data.streak_reminders);
      if (data.theme === "light" || data.theme === "dark") {
        theme = data.theme;
      }
    }
  }

  return {
    isDemoMode: false,
    email: user.email ?? profile?.email ?? null,
    fullName:
      profile?.full_name ||
      (user.user_metadata?.full_name as string | undefined) ||
      user.email ||
      "Learner",
    learningLevel:
      profile?.learning_level === "intermediate" ? "intermediate" : "beginner",
    preferredLanguage,
    emailNotifications,
    streakReminders,
    theme,
  };
}
