export {
  BADGE_BY_SLUG,
  STARTER_BADGE_CATALOG,
  STARTER_BADGE_SLUGS,
  XP_RULES,
} from "./constants";
export {
  buildAchievementStatuses,
  buildRealRecommendations,
  computeContinueLearningTarget,
  computeEffectiveStreak,
  computeModuleProgressList,
  computePracticeStatsSummary,
} from "./computations";
export {
  fetchClientLessonProgress,
  fetchClientQuestionSolvedStatus,
  saveLessonProgressAndSyncBadges,
  savePracticeSubmissionAndSyncBadges,
} from "./service";
export type {
  AchievementStatusItem,
  AchievementsSnapshot,
  BadgeCatalogItem,
  ContinueLearningTarget,
  DashboardSnapshot,
  LessonProgressRecord,
  ModuleProgressItem,
  RecentActivityItem,
  RecommendedNextItem,
  RecordProgressResult,
  StarterBadgeSlug,
  SubmissionRecord,
} from "./types";
