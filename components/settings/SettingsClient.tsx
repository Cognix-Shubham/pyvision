"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  CheckCircle2,
  Globe,
  KeyRound,
  Loader2,
  LogOut,
  Moon,
  Save,
  Sun,
  UserCog,
} from "lucide-react";
import { useTheme, type AppTheme } from "@/components/theme";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonVariants } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { useToast } from "@/components/ui/Toast";
import { createSupabaseBrowserClient, useAuth } from "@/lib/supabase";
import type {
  LearningLevel,
  PreferredLanguage,
  UserSettingsData,
} from "@/lib/supabase/settings";
import { cn } from "@/lib/utils";

const LANGUAGE_OPTIONS: Array<{
  value: PreferredLanguage;
  label: string;
  description: string;
  badge: string;
}> = [
  {
    value: "english",
    label: "Simple English",
    description:
      "Clear beginner-friendly English explanations across all lessons and visualizers (currently active).",
    badge: "Active Default",
  },
  {
    value: "hinglish",
    label: "Hinglish (Stored i18n Preference)",
    description:
      "Saves your preference for conversational Hinglish in future multi-language packs.",
    badge: "i18n Ready",
  },
  {
    value: "hindi",
    label: "Hindi (Future Localization)",
    description:
      "Stores Hindi preference for upcoming localized lesson content packs.",
    badge: "Planned",
  },
];

export function SettingsClient({ initial }: { initial: UserSettingsData }) {
  const router = useRouter();
  const { toast } = useToast();
  const { user, signOut, refreshSession } = useAuth();
  const { theme: activeTheme, mounted, setTheme } = useTheme();
  const displayTheme: AppTheme = mounted ? activeTheme : initial.theme;

  const [fullName, setFullName] = React.useState(initial.fullName);
  const [learningLevel, setLearningLevel] = React.useState<LearningLevel>(
    initial.learningLevel
  );
  const [preferredLanguage, setPreferredLanguage] =
    React.useState<PreferredLanguage>(initial.preferredLanguage);
  const [emailNotifications, setEmailNotifications] = React.useState(
    initial.emailNotifications
  );
  const [streakReminders, setStreakReminders] = React.useState(
    initial.streakReminders
  );

  const [saving, setSaving] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState<string | null>(null);

  const handleSaveSettings = async (event: React.FormEvent) => {
    event.preventDefault();

    if (initial.isDemoMode) {
      toast({
        title: "Demo Mode Active",
        description:
          "Settings cannot be saved to a database until Supabase environment variables are configured.",
        variant: "warning",
      });
      return;
    }

    const trimmedName = fullName.trim();
    if (trimmedName.length < 2) {
      toast({
        title: "Invalid Name",
        description: "Full name must be at least 2 characters.",
        variant: "error",
      });
      return;
    }

    const supabase = createSupabaseBrowserClient();
    if (!supabase || !user) {
      toast({
        title: "Sign In Required",
        description: "Please log in again to save settings.",
        variant: "error",
      });
      return;
    }

    setSaving(true);
    setSavedNotice(null);

    try {
      const { error: profileError } = await supabase
        .from("profiles")
        .update({
          full_name: trimmedName,
          learning_level: learningLevel,
        })
        .eq("id", user.id);

      if (profileError) {
        toast({
          title: "Profile Update Failed",
          description: profileError.message,
          variant: "error",
        });
        return;
      }

      const { error: settingsError } = await supabase
        .from("user_settings")
        .upsert(
          {
            user_id: user.id,
            preferred_language: preferredLanguage,
            email_notifications: emailNotifications,
            streak_reminders: streakReminders,
            theme: activeTheme,
          },
          { onConflict: "user_id" }
        );

      if (settingsError) {
        toast({
          title: "Preferences Save Failed",
          description: settingsError.message,
          variant: "error",
        });
        return;
      }

      await refreshSession();
      router.refresh();
      setSavedNotice("Settings saved to your Supabase account.");
      toast({
        title: "Settings Saved",
        description: "Your language, notification, and profile preferences were updated.",
        variant: "success",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    toast({ title: "Signed out", variant: "info" });
    router.push("/");
    router.refresh();
  };

  return (
    <form onSubmit={handleSaveSettings} className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-end">
        <div>
          <Badge variant={initial.isDemoMode ? "warning" : "success"}>
            {initial.isDemoMode
              ? "Demo Mode Preview"
              : "Authenticated Settings"}
          </Badge>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
            Account &amp; Learning Settings
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Manage your learning level, stored i18n language preference,
            notifications, theme, and account access.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link href="/profile" className={buttonVariants("outline", "sm")}>
            View Profile
          </Link>
          <Link href="/dashboard" className={buttonVariants("ghost", "sm")}>
            Dashboard
          </Link>
        </div>
      </div>

      {/* Account Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <UserCog
              className="h-4 w-4 text-accent-primary"
              aria-hidden="true"
            />
            Account &amp; Learning Profile
          </CardTitle>
          <CardDescription>
            Stored in <code className="font-mono text-xs">public.profiles</code>{" "}
            and protected by Row Level Security.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="settings-full-name"
              className="block text-xs font-medium text-text-secondary"
            >
              Full Name
            </label>
            <input
              id="settings-full-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              disabled={initial.isDemoMode || saving}
              className="mt-1.5 h-10 w-full rounded-lg border border-border-strong bg-background-secondary px-3 text-sm text-text-primary disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="settings-email"
              className="block text-xs font-medium text-text-secondary"
            >
              Account Email
            </label>
            <input
              id="settings-email"
              type="email"
              value={initial.email || "Demo Mode (not signed in)"}
              disabled
              className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background-secondary/50 px-3 text-sm text-text-secondary opacity-75"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="settings-level"
              className="block text-xs font-medium text-text-secondary"
            >
              Current Learning Level
            </label>
            <select
              id="settings-level"
              value={learningLevel}
              onChange={(e) =>
                setLearningLevel(e.target.value as LearningLevel)
              }
              disabled={initial.isDemoMode || saving}
              className="mt-1.5 h-10 w-full rounded-lg border border-border-strong bg-background-secondary px-3 text-sm text-text-primary disabled:opacity-60 sm:max-w-xs"
            >
              <option value="beginner">Beginner (Starting from zero)</option>
              <option value="intermediate">
                Intermediate (Familiar with basics)
              </option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* i18n Language Preference */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Globe
              className="h-4 w-4 text-accent-secondary"
              aria-hidden="true"
            />
            Teaching Language Preference (i18n-Ready)
          </CardTitle>
          <CardDescription>
            Stored in{" "}
            <code className="font-mono text-xs">
              user_settings.preferred_language
            </code>{" "}
            so content packs can switch cleanly across languages as localized
            translations are added.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-3">
          {LANGUAGE_OPTIONS.map((option) => {
            const active = preferredLanguage === option.value;
            return (
              <button
                key={option.value}
                type="button"
                disabled={initial.isDemoMode || saving}
                onClick={() => setPreferredLanguage(option.value)}
                className={cn(
                  "flex flex-col justify-between rounded-xl border p-4 text-left transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-60",
                  active
                    ? "border-accent-primary bg-accent-primary/10"
                    : "border-border bg-background-secondary/60 hover:border-border-strong"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-text-primary">
                      {option.label}
                    </span>
                    <Badge
                      variant={active ? "primary" : "outline"}
                      className="text-[10px]"
                    >
                      {option.badge}
                    </Badge>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </CardContent>
      </Card>

      {/* Notification Preferences & Theme */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Bell className="h-4 w-4 text-warning" aria-hidden="true" />
              Notification Preferences
            </CardTitle>
            <CardDescription>
              Saved in <code className="font-mono text-xs">user_settings</code>{" "}
              for future email digests and streak reminders.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <label className="flex items-start gap-3 rounded-xl border border-border bg-background-secondary/60 p-3.5 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={emailNotifications}
                onChange={(e) => setEmailNotifications(e.target.checked)}
                disabled={initial.isDemoMode || saving}
                className="mt-0.5 h-4 w-4 accent-accent-primary"
              />
              <div>
                <p className="font-medium text-text-primary">
                  Course &amp; Module Release Updates
                </p>
                <p className="text-xs text-text-secondary">
                  Receive notices when new courses, projects, or practice challenges launch.
                </p>
              </div>
            </label>

            <label className="flex items-start gap-3 rounded-xl border border-border bg-background-secondary/60 p-3.5 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={streakReminders}
                onChange={(e) => setStreakReminders(e.target.checked)}
                disabled={initial.isDemoMode || saving}
                className="mt-0.5 h-4 w-4 accent-accent-primary"
              />
              <div>
                <p className="font-medium text-text-primary">
                  Daily Streak Reminders
                </p>
                <p className="text-xs text-text-secondary">
                  Preference flag for keeping your daily Python habit on track.
                </p>
              </div>
            </label>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Moon
                className="h-4 w-4 text-accent-secondary"
                aria-hidden="true"
              />
              Appearance Theme
            </CardTitle>
            <CardDescription>
              Switch anytime between Dark Mode and Light Mode (saved in your
              browser{!initial.isDemoMode ? " and account settings" : ""}).
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setTheme("dark")}
              className={cn(
                "rounded-xl border p-4 text-left transition-colors cursor-pointer",
                displayTheme === "dark"
                  ? "border-accent-primary bg-accent-primary/10"
                  : "border-border bg-background-secondary/60 hover:border-border-strong"
              )}
            >
              <div className="flex items-center justify-between">
                <Moon
                  className={cn(
                    "h-4 w-4",
                    displayTheme === "dark"
                      ? "text-accent-primary"
                      : "text-text-secondary"
                  )}
                  aria-hidden="true"
                />
                <Badge
                  variant={displayTheme === "dark" ? "primary" : "outline"}
                  className="text-[10px]"
                >
                  {displayTheme === "dark" ? "Active" : "Switch"}
                </Badge>
              </div>
              <p className="mt-2.5 text-sm font-semibold text-text-primary">
                Dark Theme
              </p>
              <p className="mt-1 text-xs text-text-secondary">
                Deep navy surface (#080B16) with high-contrast syntax colors.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setTheme("light")}
              className={cn(
                "rounded-xl border p-4 text-left transition-colors cursor-pointer",
                displayTheme === "light"
                  ? "border-accent-primary bg-accent-primary/10"
                  : "border-border bg-background-secondary/60 hover:border-border-strong"
              )}
            >
              <div className="flex items-center justify-between">
                <Sun
                  className={cn(
                    "h-4 w-4",
                    displayTheme === "light"
                      ? "text-warning"
                      : "text-text-secondary"
                  )}
                  aria-hidden="true"
                />
                <Badge
                  variant={displayTheme === "light" ? "primary" : "outline"}
                  className="text-[10px]"
                >
                  {displayTheme === "light" ? "Active" : "Switch"}
                </Badge>
              </div>
              <p className="mt-2.5 text-sm font-semibold text-text-primary">
                Light Theme
              </p>
              <p className="mt-1 text-xs text-text-secondary">
                Clean daylight canvas (#F8FAFC) with crisp readable contrast.
              </p>
            </button>
          </CardContent>
        </Card>
      </div>

      {/* Save & Security Actions */}
      <Card>
        <CardContent className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
          <div className="space-y-1">
            {savedNotice ? (
              <p className="flex items-center gap-1.5 text-xs font-medium text-success">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                {savedNotice}
              </p>
            ) : (
              <p className="text-xs text-text-secondary">
                {initial.isDemoMode
                  ? "Configure Supabase in .env.local to save account and language settings."
                  : "Changes apply immediately to your profile and settings rows."}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {!initial.isDemoMode ? (
              <>
                <Link
                  href="/forgot-password"
                  className={buttonVariants("outline", "sm")}
                >
                  <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset Password
                </Link>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleSignOut}
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  Sign Out
                </Button>
              </>
            ) : null}

            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={initial.isDemoMode || saving}
            >
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" aria-hidden="true" />
                  Save Settings
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </form>
  );
}
