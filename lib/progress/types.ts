import type { PracticeDifficulty, PracticeTopic } from "@/lib/evaluator";

export type StarterBadgeSlug =
  | "first-step"
  | "variable-explorer"
  | "logic-builder"
  | "bug-hunter"
  | "string-whisperer"
  | "loop-master"
  | "list-architect"
  | "code-sprinter"
  | "streak-keeper"
  | "python-beginner"
  | "algorithm-adept"
  | "core-python-graduate";

export type BadgeIconName =
  | "sparkles"
  | "box"
  | "lightbulb"
  | "bug"
  | "type"
  | "repeat"
  | "layers"
  | "flame"
  | "zap"
  | "award"
  | "terminal"
  | "trophy";

export interface BadgeCatalogItem {
  slug: StarterBadgeSlug;
  title: string;
  description: string;
  requirementText: string;
  actionHref: string;
  actionLabel: string;
  iconName: BadgeIconName;
  xpReward: number;
  requirementType: string;
  requirementValue: number;
}

export interface AchievementStatusItem extends BadgeCatalogItem {
  earned: boolean;
  earnedAt: string | null;
  progressCurrent: number;
  progressTarget: number;
  progressLabel: string;
}

export interface LessonProgressRecord {
  lessonSlug: string;
  completed: boolean;
  quizScore: number | null;
  quizTotal: number | null;
  completedAt: string | null;
  updatedAt: string;
}

export interface SubmissionRecord {
  id: string;
  questionSlug: string;
  passed: boolean;
  passedCount: number;
  totalCount: number;
  createdAt: string;
}

export interface ModuleProgressItem {
  moduleId: number;
  slug: string;
  title: string;
  status: "available" | "coming-soon";
  completedLessons: number;
  availableLessons: number;
  totalLessons: number;
  percentage: number;
  nextLessonSlug: string | null;
  nextLessonTitle: string | null;
}

export interface RecentActivityItem {
  id: string;
  kind: "lesson_completed" | "quiz_saved" | "practice_passed" | "practice_attempted" | "badge_earned";
  title: string;
  subtitle: string;
  timestamp: string;
  href: string;
  badgeText: string;
  badgeVariant: "success" | "primary" | "warning" | "outline";
}

export interface RecommendedNextItem {
  id: string;
  category: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
}

export interface ContinueLearningTarget {
  hasStarted: boolean;
  lessonSlug: string;
  lessonNumber: string;
  lessonTitle: string;
  moduleNumber: number;
  moduleTitle: string;
  isAllCoreCompleted: boolean;
  href: string;
  ctaLabel: string;
}

export interface DashboardSnapshot {
  isDemoMode: boolean;
  hasStarted: boolean;
  fullName: string;
  email: string | null;
  learningLevel: string;
  currentCourseTitle: string;
  currentCourseSubtitle: string;
  totalXp: number;
  currentStreak: number;
  longestStreak: number;
  lastActivityDate: string | null;
  completedLessonsCount: number;
  totalAvailableLessons: number;
  totalCurriculumLessons: number;
  overallProgressPct: number;
  availableProgressPct: number;
  solvedPracticeCount: number;
  totalPracticeCount: number;
  practiceByDifficulty: Record<PracticeDifficulty, { solved: number; total: number }>;
  practiceByTopic: Array<{ topic: PracticeTopic; solved: number; total: number }>;
  moduleProgress: ModuleProgressItem[];
  achievements: AchievementStatusItem[];
  earnedBadgesCount: number;
  recentActivity: RecentActivityItem[];
  continueLearning: ContinueLearningTarget;
  recommendations: RecommendedNextItem[];
}

export interface AchievementsSnapshot {
  isDemoMode: boolean;
  totalXp: number;
  earnedCount: number;
  totalCount: number;
  earnedBadgeXp: number;
  achievements: AchievementStatusItem[];
}

export interface RecordProgressResult {
  persisted: boolean;
  reason?: "demo_mode" | "unauthenticated" | "not_seeded" | "error";
  message?: string;
  completed?: boolean;
  newlyCompleted?: boolean;
  xpGained: number;
  badgeXpGained: number;
  totalXp?: number;
  currentStreak?: number;
  longestStreak?: number;
  unlockedBadges: BadgeCatalogItem[];
}
