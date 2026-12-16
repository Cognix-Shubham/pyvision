import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  Flame,
  History,
  Lock,
  Play,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import type { DashboardSnapshot } from "@/lib/progress";
import { cn } from "@/lib/utils";
import { BadgeIcon } from "./BadgeIcon";
import { BadgeOrbit3D } from "./BadgeOrbit3D";

function formatShortDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Recently";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function DashboardView({
  snapshot,
}: {
  snapshot: DashboardSnapshot;
}) {
  const coreModules = snapshot.moduleProgress.filter((m) => m.availableLessons > 0);
  const comingSoonModulesCount = snapshot.moduleProgress.filter(
    (m) => m.status === "coming-soon"
  ).length;
  const earnedBadges = snapshot.achievements.filter((a) => a.earned);

  return (
    <div className="space-y-6">
      {/* Header: Welcome + Name + Current Course */}
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-5 lg:flex-row lg:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={snapshot.isDemoMode ? "warning" : "success"}>
              {snapshot.isDemoMode ? "Demo Mode (Unsaved)" : "Synced Progress"}
            </Badge>
            <Badge variant="primary">{snapshot.currentCourseTitle}</Badge>
          </div>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
            Welcome, {snapshot.fullName}
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            {snapshot.isDemoMode
              ? "All metrics below start at zero in Demo Mode. Connect Supabase to save real progress."
              : snapshot.hasStarted
                ? "Your progress, XP, daily streak, and badges below are computed from your real learning activity."
                : "Welcome to PyVision! Complete your first lesson or solve a practice problem to start building your progress."}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href={snapshot.continueLearning.href}
            className={buttonVariants("primary", "sm")}
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            {snapshot.continueLearning.ctaLabel}
          </Link>
          <Link href="/practice" className={buttonVariants("outline", "sm")}>
            <Code2 className="h-4 w-4" aria-hidden="true" />
            Practice Library
          </Link>
        </div>
      </div>

      {/* Empty state banner for brand-new users (0 activity, 0 XP, 0 streak) */}
      {!snapshot.hasStarted ? (
        <EmptyState
          icon={<Compass className="h-5 w-5 text-accent-primary" aria-hidden="true" />}
          title="Your learning dashboard is ready — zero fake stats!"
          description="You have 0 XP, 0 completed lessons, and 0 solved problems right now. Complete Lesson 1.1 (What is Programming?) or pass a Practice problem to earn your first +25 XP and unlock the First Step badge."
          action={
            <div className="flex flex-wrap justify-center gap-2.5">
              <Link
                href="/learn/python/what-is-programming"
                className={buttonVariants("primary", "sm")}
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Start Lesson 1.1
              </Link>
              <Link
                href="/practice/variables-swap"
                className={buttonVariants("outline", "sm")}
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                Try First Practice Problem
              </Link>
            </div>
          }
        />
      ) : null}

      {/* Top 4 Real Metric Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total XP",
            value: `${snapshot.totalXp} XP`,
            subtext:
              "From completed lessons, perfect quizzes, solved practice & badges",
            icon: Zap,
            iconClass: "text-accent-primary border-accent-primary/30 bg-accent-primary/10",
            orbClass: "bg-accent-primary/40",
            cardHover:
              "hover:border-accent-primary/60 hover:shadow-[0_14px_34px_-12px_rgba(139,92,246,0.42)]",
            valueHover: "group-hover/kpi:text-accent-primary",
          },
          {
            label: "Daily Streak",
            value: `${snapshot.currentStreak} ${snapshot.currentStreak === 1 ? "day" : "days"}`,
            subtext: `Longest streak: ${snapshot.longestStreak} ${snapshot.longestStreak === 1 ? "day" : "days"}`,
            icon: Flame,
            iconClass:
              snapshot.currentStreak > 0
                ? "text-warning border-warning/35 bg-warning/15"
                : "text-warning border-warning/25 bg-warning/10",
            orbClass: "bg-warning/35",
            cardHover:
              "hover:border-warning/60 hover:shadow-[0_14px_34px_-12px_rgba(245,158,11,0.38)]",
            valueHover: "group-hover/kpi:text-warning",
          },
          {
            label: "Lessons Completed",
            value: `${snapshot.completedLessonsCount} / ${snapshot.totalAvailableLessons}`,
            subtext: `${snapshot.availableProgressPct}% of Modules 1–${coreModules.length} (${snapshot.totalAvailableLessons} lessons)`,
            icon: BookOpen,
            iconClass:
              "text-accent-secondary border-accent-secondary/30 bg-accent-secondary/10",
            orbClass: "bg-accent-secondary/40",
            cardHover:
              "hover:border-accent-secondary/60 hover:shadow-[0_14px_34px_-12px_rgba(59,130,246,0.42)]",
            valueHover: "group-hover/kpi:text-accent-secondary",
          },
          {
            label: "Practice Solved",
            value: `${snapshot.solvedPracticeCount} / ${snapshot.totalPracticeCount}`,
            subtext: `Easy ${snapshot.practiceByDifficulty.Easy.solved}/${snapshot.practiceByDifficulty.Easy.total} · Med ${snapshot.practiceByDifficulty.Medium.solved}/${snapshot.practiceByDifficulty.Medium.total} · Hard ${snapshot.practiceByDifficulty.Hard.solved}/${snapshot.practiceByDifficulty.Hard.total}`,
            icon: Code2,
            iconClass: "text-success border-success/30 bg-success/10",
            orbClass: "bg-success/35",
            cardHover:
              "hover:border-success/60 hover:shadow-[0_14px_34px_-12px_rgba(34,197,94,0.38)]",
            valueHover: "group-hover/kpi:text-success",
          },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card
              key={kpi.label}
              className={cn(
                "group/kpi relative overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1",
                kpi.cardHover
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full blur-2xl opacity-0 transition-opacity duration-300 group-hover/kpi:opacity-70",
                  kpi.orbClass
                )}
              />
              <CardContent className="relative p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-text-secondary transition-colors group-hover/kpi:text-text-primary">
                    {kpi.label}
                  </span>
                  <span
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-lg border transition-transform duration-300 ease-out group-hover/kpi:scale-110 group-hover/kpi:rotate-6",
                      kpi.iconClass
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p
                  className={cn(
                    "mt-2 origin-left text-2xl font-semibold text-text-primary transition-all duration-300 group-hover/kpi:scale-105",
                    kpi.valueHover
                  )}
                >
                  {kpi.value}
                </p>
                <p className="mt-1 text-xs text-text-secondary">{kpi.subtext}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Continue Learning + Overall Course Progress */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="group/continue relative overflow-hidden border-accent-primary/35 bg-accent-primary/5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-accent-primary/70 hover:bg-accent-primary/10 hover:shadow-[0_18px_42px_-16px_rgba(139,92,246,0.45)] lg:col-span-7">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent-primary/25 blur-3xl opacity-0 transition-opacity duration-300 group-hover/continue:opacity-100"
          />
          <CardHeader className="relative">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="primary">Continue Learning</Badge>
              <span className="text-xs text-text-secondary">
                Module {snapshot.continueLearning.moduleNumber}:{" "}
                {snapshot.continueLearning.moduleTitle}
              </span>
            </div>
            <CardTitle className="mt-2 text-xl">
              {snapshot.continueLearning.isAllCoreCompleted
                ? snapshot.continueLearning.lessonTitle
                : `Lesson ${snapshot.continueLearning.lessonNumber}: ${snapshot.continueLearning.lessonTitle}`}
            </CardTitle>
            <CardDescription>
              {snapshot.continueLearning.isAllCoreCompleted
                ? `You finished every available lesson across Modules 1–${coreModules.length}. Keep sharpening your logic in the Practice Library.`
                : snapshot.continueLearning.hasStarted
                  ? "Pick up right where your real learning progress left off."
                  : "Begin from zero with visual examples, step-by-step execution, and a hands-on code check."}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-text-secondary">
                  Overall Course Progress ({snapshot.completedLessonsCount} of{" "}
                  {snapshot.totalCurriculumLessons} total curriculum lessons)
                </span>
                <span className="font-semibold text-text-primary">
                  {snapshot.overallProgressPct}%
                </span>
              </div>
              <div
                className="h-2.5 w-full overflow-hidden rounded-full bg-background-secondary"
                role="progressbar"
                aria-valuenow={snapshot.overallProgressPct}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full rounded-full bg-accent-primary transition-all"
                  style={{ width: `${snapshot.overallProgressPct}%` }}
                />
              </div>
              <p className="text-[11px] text-text-secondary">
                Modules 1–{coreModules.length} unlocked: {snapshot.completedLessonsCount} /{" "}
                {snapshot.totalAvailableLessons} lessons completed ({snapshot.availableProgressPct}%).
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link
                href={snapshot.continueLearning.href}
                className={buttonVariants("primary", "md")}
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                {snapshot.continueLearning.ctaLabel}
              </Link>
              <Link
                href="/learn/python"
                className={buttonVariants("outline", "md")}
              >
                Full Curriculum Roadmap
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Badges Preview Card */}
        <Card className="transition-all duration-300 hover:border-border-strong lg:col-span-5">
          <CardHeader className="flex flex-row items-start justify-between gap-2">
            <div>
              <CardTitle className="flex items-center gap-2 text-base">
                <Award className="h-4 w-4 text-accent-primary" aria-hidden="true" />
                Badges ({snapshot.earnedBadgesCount} / {snapshot.achievements.length})
              </CardTitle>
              <CardDescription>
                Awarded strictly via protected Supabase RPC checks.
              </CardDescription>
            </div>
            <Link
              href="/achievements"
              className="text-xs font-medium text-accent-secondary hover:underline"
            >
              View All
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            <BadgeOrbit3D
              achievements={snapshot.achievements}
              totalXp={snapshot.totalXp}
              variant="mini"
            />

            {earnedBadges.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border-strong bg-background-secondary/50 p-4 text-xs text-text-secondary">
                No badges earned yet. Complete your first lesson to unlock{" "}
                <strong className="text-text-primary">First Step (+25 XP)</strong>.
              </div>
            ) : null}

            <div className="grid gap-2">
              {snapshot.achievements.slice(0, 6).map((badge) => (
                <Link
                  key={badge.slug}
                  href="/achievements"
                  className={cn(
                    "group/badge flex items-center justify-between gap-3 rounded-lg border px-3 py-2 text-xs transition-all duration-200 hover:translate-x-1",
                    badge.earned
                      ? "border-success/40 bg-success/10 hover:border-success/70 hover:bg-success/15"
                      : "border-border bg-background-secondary/60 opacity-85 hover:border-accent-primary/45 hover:bg-card hover:opacity-100"
                  )}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div
                      className={cn(
                        "flex h-7 w-7 shrink-0 items-center justify-center rounded-md border transition-transform duration-200 group-hover/badge:scale-110 group-hover/badge:-rotate-6",
                        badge.earned
                          ? "border-success/50 bg-success/15 text-success"
                          : "border-border bg-background text-text-secondary group-hover/badge:border-accent-primary/40 group-hover/badge:text-accent-primary"
                      )}
                    >
                      <BadgeIcon iconName={badge.iconName} className="h-3.5 w-3.5" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-text-primary transition-colors group-hover/badge:text-accent-primary">
                        {badge.title}
                      </p>
                      <p className="truncate text-[11px] text-text-secondary">
                        {badge.earned ? "Earned" : badge.progressLabel}
                      </p>
                    </div>
                  </div>

                  {badge.earned ? (
                    <Badge variant="success" className="shrink-0 text-[10px]">
                      <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" />
                      +{badge.xpReward} XP
                    </Badge>
                  ) : (
                    <Lock
                      className="h-3.5 w-3.5 shrink-0 text-text-secondary transition-colors group-hover/badge:text-accent-primary"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Roadmap Preview + Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="transition-all duration-300 hover:border-border-strong lg:col-span-6">
          <CardHeader className="flex flex-row items-start justify-between gap-2">
            <div>
              <CardTitle className="flex items-center gap-2 text-base">
                <Target className="h-4 w-4 text-accent-secondary" aria-hidden="true" />
                Python Roadmap Preview
              </CardTitle>
              <CardDescription>
                {comingSoonModulesCount > 0
                  ? `Real completion across Modules 1–${coreModules.length} (${comingSoonModulesCount} upcoming modules coming soon).`
                  : `Real completion across all ${coreModules.length} unlocked Python modules.`}
              </CardDescription>
            </div>
            <Link
              href="/learn/python"
              className="text-xs font-medium text-accent-secondary hover:underline"
            >
              Open Roadmap
            </Link>
          </CardHeader>
          <CardContent className="space-y-2">
            {coreModules.map((mod) => (
              <Link
                key={mod.slug}
                href={
                  mod.nextLessonSlug
                    ? `/learn/python/${mod.nextLessonSlug}`
                    : "/learn/python"
                }
                className="group/rm block space-y-1.5 rounded-lg border border-transparent px-2.5 py-2 transition-all duration-200 hover:translate-x-1 hover:border-border-strong hover:bg-background-secondary/75"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="truncate font-medium text-text-primary transition-colors group-hover/rm:text-accent-secondary">
                    Module {mod.moduleId}: {mod.title}
                  </span>
                  <span className="shrink-0 font-mono text-text-secondary group-hover/rm:text-text-primary">
                    {mod.completedLessons}/{mod.availableLessons} lessons ({mod.percentage}%)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-background-secondary">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-300",
                      mod.percentage === 100
                        ? "bg-success"
                        : "bg-accent-secondary group-hover/rm:bg-accent-primary"
                    )}
                    style={{ width: `${mod.percentage}%` }}
                  />
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>

        <Card className="transition-all duration-300 hover:border-border-strong lg:col-span-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <History className="h-4 w-4 text-accent-primary" aria-hidden="true" />
              Recent Activity
            </CardTitle>
            <CardDescription>
              Latest completed lessons, saved quizzes, solved problems, and badges.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {snapshot.recentActivity.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border-strong bg-background-secondary/50 px-4 py-8 text-center transition-colors duration-200 hover:border-accent-primary/45 hover:bg-background-secondary/80">
                <Clock
                  className="mx-auto h-6 w-6 text-text-secondary"
                  aria-hidden="true"
                />
                <p className="mt-2 text-sm font-medium text-text-primary">
                  No recorded activity yet
                </p>
                <p className="mt-1 text-xs text-text-secondary">
                  Complete a lesson, answer a quiz, or evaluate a practice problem
                  to see your activity timeline here.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {snapshot.recentActivity.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="group/act flex items-center justify-between gap-3 rounded-xl border border-border bg-background-secondary/60 px-3.5 py-2.5 transition-all duration-200 hover:translate-x-1 hover:border-accent-primary/50 hover:bg-card"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 shrink-0 rounded-full bg-accent-primary/50 transition-transform duration-200 group-hover/act:scale-125 group-hover/act:bg-accent-primary"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-text-primary transition-colors group-hover/act:text-accent-primary">
                          {item.title}
                        </p>
                        <p className="truncate text-[11px] text-text-secondary">
                          {item.subtitle} · {formatShortDate(item.timestamp)}
                        </p>
                      </div>
                    </div>
                    <Badge variant={item.badgeVariant} className="shrink-0 text-[10px]">
                      {item.badgeText}
                    </Badge>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Real Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Sparkles className="h-4 w-4 text-warning" aria-hidden="true" />
            Recommended Next Steps
          </CardTitle>
          <CardDescription>
            Based on your current lesson progress, unsolved practice topics, and upcoming badges.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {snapshot.recommendations.map((rec) => (
              <Link
                key={rec.id}
                href={rec.href}
                className="group/rec relative flex flex-col justify-between overflow-hidden rounded-xl border border-border bg-background-secondary/60 p-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-accent-secondary/60 hover:bg-card hover:shadow-[0_14px_32px_-14px_rgba(59,130,246,0.38)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-5 -top-5 h-16 w-16 rounded-full bg-accent-secondary/25 blur-xl opacity-0 transition-opacity duration-300 group-hover/rec:opacity-100"
                />
                <div className="relative">
                  <Badge variant="outline" className="text-[10px] transition-colors group-hover/rec:border-accent-secondary/50 group-hover/rec:text-accent-secondary">
                    {rec.category}
                  </Badge>
                  <h3 className="mt-2.5 text-sm font-semibold text-text-primary transition-colors group-hover/rec:text-accent-secondary">
                    {rec.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                    {rec.description}
                  </p>
                </div>
                <div className="relative mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-accent-secondary">
                  <span>{rec.ctaLabel}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover/rec:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
