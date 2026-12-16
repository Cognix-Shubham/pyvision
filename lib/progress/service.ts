import type { SupabaseClient } from "@supabase/supabase-js";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { BADGE_BY_SLUG } from "./constants";
import type {
  BadgeCatalogItem,
  LessonProgressRecord,
  RecordProgressResult,
} from "./types";

interface RpcResponsePayload {
  ok?: boolean;
  error?: string;
  message?: string;
  completed?: boolean;
  newly_completed?: boolean;
  xp_gained?: number;
  badge_xp_gained?: number;
  total_xp?: number;
  current_streak?: number;
  longest_streak?: number;
  unlocked_badges?: string[];
}

function mapUnlockedBadges(slugs?: string[]): BadgeCatalogItem[] {
  if (!Array.isArray(slugs)) return [];
  return slugs
    .map((slug) => BADGE_BY_SLUG.get(slug))
    .filter((item): item is BadgeCatalogItem => Boolean(item));
}

function formatRpcError(error: { code?: string; message: string }): string {
  if (error.code === "PGRST202" || error.code === "42883") {
    return "Run supabase/migrations/004_phase7_progress_rpc.sql in your Supabase SQL Editor to enable progress, XP, and streak saving.";
  }
  if (error.code === "23503") {
    return "Curriculum metadata is not seeded in Supabase yet. Run 'npm run seed:supabase' first.";
  }
  return error.message;
}

async function getAuthenticatedBrowserClient(): Promise<{
  supabase: SupabaseClient | null;
  userId: string | null;
  reason?: "demo_mode" | "unauthenticated";
}> {
  const supabase = createSupabaseBrowserClient();
  if (!supabase) {
    return { supabase: null, userId: null, reason: "demo_mode" };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { supabase: null, userId: null, reason: "unauthenticated" };
  }

  return { supabase, userId: user.id };
}

export async function saveLessonProgressAndSyncBadges(params: {
  lessonSlug: string;
  markCompleted: boolean;
  quizScore?: number | null;
  quizTotal?: number | null;
}): Promise<RecordProgressResult> {
  const { supabase, reason } = await getAuthenticatedBrowserClient();
  if (!supabase) {
    return {
      persisted: false,
      reason,
      xpGained: 0,
      badgeXpGained: 0,
      unlockedBadges: [],
    };
  }

  const { data, error } = await supabase.rpc("record_lesson_activity", {
    p_lesson_slug: params.lessonSlug,
    p_mark_completed: params.markCompleted,
    p_quiz_score: params.quizScore ?? null,
    p_quiz_total: params.quizTotal ?? null,
  });

  if (error) {
    return {
      persisted: false,
      reason: "error",
      message: formatRpcError(error),
      xpGained: 0,
      badgeXpGained: 0,
      unlockedBadges: [],
    };
  }

  const payload = (data ?? {}) as RpcResponsePayload;
  if (payload.ok === false) {
    return {
      persisted: false,
      reason: payload.error === "lesson_not_seeded" ? "not_seeded" : "error",
      message: payload.message ?? "Could not save lesson progress.",
      xpGained: 0,
      badgeXpGained: 0,
      unlockedBadges: [],
    };
  }

  return {
    persisted: true,
    completed: Boolean(payload.completed),
    newlyCompleted: Boolean(payload.newly_completed),
    xpGained: Number(payload.xp_gained ?? 0),
    badgeXpGained: Number(payload.badge_xp_gained ?? 0),
    totalXp:
      typeof payload.total_xp === "number" ? payload.total_xp : undefined,
    currentStreak:
      typeof payload.current_streak === "number"
        ? payload.current_streak
        : undefined,
    longestStreak:
      typeof payload.longest_streak === "number"
        ? payload.longest_streak
        : undefined,
    unlockedBadges: mapUnlockedBadges(payload.unlocked_badges),
  };
}

export async function savePracticeSubmissionAndSyncBadges(params: {
  questionSlug: string;
  code: string;
  passed: boolean;
  passedCount: number;
  totalCount: number;
}): Promise<RecordProgressResult> {
  const { supabase, reason } = await getAuthenticatedBrowserClient();
  if (!supabase) {
    return {
      persisted: false,
      reason,
      xpGained: 0,
      badgeXpGained: 0,
      unlockedBadges: [],
    };
  }

  const { data, error } = await supabase.rpc("record_practice_submission", {
    p_question_slug: params.questionSlug,
    p_code: params.code,
    p_passed: params.passed,
    p_passed_count: params.passedCount,
    p_total_count: params.totalCount,
  });

  if (error) {
    return {
      persisted: false,
      reason: "error",
      message: formatRpcError(error),
      xpGained: 0,
      badgeXpGained: 0,
      unlockedBadges: [],
    };
  }

  const payload = (data ?? {}) as RpcResponsePayload;
  if (payload.ok === false) {
    return {
      persisted: false,
      reason: payload.error === "question_not_seeded" ? "not_seeded" : "error",
      message: payload.message ?? "Could not save practice submission.",
      xpGained: 0,
      badgeXpGained: 0,
      unlockedBadges: [],
    };
  }

  return {
    persisted: true,
    xpGained: Number(payload.xp_gained ?? 0),
    badgeXpGained: Number(payload.badge_xp_gained ?? 0),
    totalXp:
      typeof payload.total_xp === "number" ? payload.total_xp : undefined,
    currentStreak:
      typeof payload.current_streak === "number"
        ? payload.current_streak
        : undefined,
    longestStreak:
      typeof payload.longest_streak === "number"
        ? payload.longest_streak
        : undefined,
    unlockedBadges: mapUnlockedBadges(payload.unlocked_badges),
  };
}

export async function fetchClientLessonProgress(
  lessonSlug: string
): Promise<LessonProgressRecord | null> {
  const { supabase, userId } = await getAuthenticatedBrowserClient();
  if (!supabase || !userId) return null;

  const { data } = await supabase
    .from("lesson_progress")
    .select(
      "lesson_slug, completed, quiz_score, quiz_total, completed_at, updated_at"
    )
    .eq("user_id", userId)
    .eq("lesson_slug", lessonSlug)
    .maybeSingle();

  if (!data) return null;
  return {
    lessonSlug: data.lesson_slug,
    completed: Boolean(data.completed),
    quizScore: data.quiz_score ?? null,
    quizTotal: data.quiz_total ?? null,
    completedAt: data.completed_at ?? null,
    updatedAt: data.updated_at,
  };
}

export async function fetchClientQuestionSolvedStatus(
  questionSlug: string
): Promise<boolean> {
  const { supabase, userId } = await getAuthenticatedBrowserClient();
  if (!supabase || !userId) return false;

  const { count } = await supabase
    .from("submissions")
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId)
    .eq("question_slug", questionSlug)
    .eq("passed", true);

  return (count ?? 0) > 0;
}
