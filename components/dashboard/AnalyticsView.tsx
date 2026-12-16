import Link from "next/link";
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Code2,
  Flame,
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
import type { DashboardSnapshot } from "@/lib/progress";
import { cn } from "@/lib/utils";

export function AnalyticsView({ snapshot }: { snapshot: DashboardSnapshot }) {
  const coreModules = snapshot.moduleProgress.filter(
    (m) => m.status === "available"
  );
  const practicePct =
    snapshot.totalPracticeCount > 0
      ? Math.round(
          (snapshot.solvedPracticeCount / snapshot.totalPracticeCount) * 100
        )
      : 0;
  const badgePct =
    snapshot.achievements.length > 0
      ? Math.round(
          (snapshot.earnedBadgesCount / snapshot.achievements.length) * 100
        )
      : 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 lg:flex-row lg:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant={snapshot.isDemoMode ? "warning" : "primary"}
              className="font-mono text-[11px]"
            >
              <BarChart3 className="h-3 w-3" aria-hidden="true" />
              {snapshot.isDemoMode
                ? "analytics // demo-preview"
                : "analytics // live-telemetry"}
            </Badge>
            <Badge variant="outline" className="font-mono text-[11px]">
              {snapshot.learningLevel}
            </Badge>
          </div>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
            Learning Analytics
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-text-secondary">
            Real-time telemetry across Python modules, topic mastery, coding
            difficulty tiers, and consistency streaks.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link href="/dashboard" className={buttonVariants("outline", "sm")}>
            Dashboard
          </Link>
          <Link href="/practice" className={buttonVariants("primary", "sm")}>
            Boost Mastery
          </Link>
        </div>
      </div>

      {/* Top KPI Telemetry Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            code: "01 // CURRICULUM",
            label: "Core Course Completion",
            value: `${snapshot.availableProgressPct}%`,
            sub: `${snapshot.completedLessonsCount} / ${snapshot.totalAvailableLessons} lessons`,
            icon: BookOpen,
            accent: "text-accent-secondary",
            iconBox: "border-accent-secondary/35 bg-accent-secondary/10 text-accent-secondary",
            orb: "bg-accent-secondary/35",
            topBar: "from-accent-secondary to-accent-primary",
            hoverCard: "hover:border-accent-secondary/65 hover:shadow-[0_16px_36px_-14px_rgba(59,130,246,0.4)]",
          },
          {
            code: "02 // SOLVE RATE",
            label: "Practice Mastery",
            value: `${practicePct}%`,
            sub: `${snapshot.solvedPracticeCount} / ${snapshot.totalPracticeCount} problems`,
            icon: Code2,
            accent: "text-success",
            iconBox: "border-success/35 bg-success/10 text-success",
            orb: "bg-success/35",
            topBar: "from-success to-accent-secondary",
            hoverCard: "hover:border-success/65 hover:shadow-[0_16px_36px_-14px_rgba(34,197,94,0.4)]",
          },
          {
            code: "03 // MOMENTUM",
            label: "Active / Best Streak",
            value: `${snapshot.currentStreak}d / ${snapshot.longestStreak}d`,
            sub: "Consecutive active days",
            icon: Flame,
            accent: "text-warning",
            iconBox: "border-warning/35 bg-warning/10 text-warning",
            orb: "bg-warning/35",
            topBar: "from-warning to-accent-primary",
            hoverCard: "hover:border-warning/65 hover:shadow-[0_16px_36px_-14px_rgba(245,158,11,0.38)]",
          },
          {
            code: "04 // SCORE",
            label: "Total Earned XP",
            value: `${snapshot.totalXp} XP`,
            sub: `${snapshot.earnedBadgesCount}/${snapshot.achievements.length} badges (${badgePct}%)`,
            icon: Zap,
            accent: "text-accent-primary",
            iconBox: "border-accent-primary/35 bg-accent-primary/10 text-accent-primary",
            orb: "bg-accent-primary/40",
            topBar: "from-accent-secondary via-accent-primary to-success",
            hoverCard: "hover:border-accent-primary/65 hover:shadow-[0_16px_36px_-14px_rgba(139,92,246,0.42)]",
          },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card
              key={kpi.code}
              className={cn(
                "group/kpi relative overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1",
                kpi.hoverCard
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r transition-transform duration-300 ease-out group-hover/kpi:scale-x-100",
                  kpi.topBar
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full blur-2xl opacity-0 transition-opacity duration-300 group-hover/kpi:opacity-75",
                  kpi.orb
                )}
              />
              <CardContent className="relative flex items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-text-secondary/80">
                    {kpi.code}
                  </p>
                  <p className="mt-1 text-xs text-text-secondary">{kpi.label}</p>
                  <p className={cn("mt-1 font-mono text-xl font-bold", kpi.accent)}>
                    {kpi.value}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[10px] text-text-secondary">
                    {kpi.sub}
                  </p>
                </div>
                <span
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ease-out group-hover/kpi:scale-110 group-hover/kpi:-rotate-6",
                    kpi.iconBox
                  )}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Topic Mastery + Difficulty Breakdown */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="transition-all duration-300 hover:border-border-strong lg:col-span-7">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Target className="h-4 w-4 text-accent-primary" aria-hidden="true" />
              Topic Mastery Breakdown
            </CardTitle>
            <CardDescription>
              Problems solved per topic across Python coding and debug banks.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {snapshot.practiceByTopic.map((item) => {
              const pct =
                item.total > 0
                  ? Math.round((item.solved / item.total) * 100)
                  : 0;
              return (
                <div
                  key={item.topic}
                  className="group/top rounded-lg border border-transparent p-2 transition-colors hover:border-border-strong hover:bg-background-secondary/60"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-text-primary group-hover/top:text-accent-primary">
                      {item.topic}
                    </span>
                    <span className="font-mono text-text-secondary">
                      {item.solved}/{item.total} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-background-secondary">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all duration-300",
                        pct === 100
                          ? "bg-success"
                          : pct > 0
                            ? "bg-gradient-to-r from-accent-secondary to-accent-primary"
                            : "bg-transparent"
                      )}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card className="transition-all duration-300 hover:border-border-strong lg:col-span-5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Award className="h-4 w-4 text-success" aria-hidden="true" />
              Difficulty Distribution
            </CardTitle>
            <CardDescription>
              Solved problems across Easy, Medium, and Hard tiers.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {(
              [
                {
                  tier: "Easy" as const,
                  barClass: "bg-success",
                  textClass: "text-success",
                },
                {
                  tier: "Medium" as const,
                  barClass: "bg-warning",
                  textClass: "text-warning",
                },
                {
                  tier: "Hard" as const,
                  barClass: "bg-error",
                  textClass: "text-error",
                },
              ] as const
            ).map(({ tier, barClass, textClass }) => {
              const bucket = snapshot.practiceByDifficulty[tier];
              const pct =
                bucket.total > 0
                  ? Math.round((bucket.solved / bucket.total) * 100)
                  : 0;
              return (
                <div
                  key={tier}
                  className="rounded-xl border border-border bg-background-secondary/60 p-3.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className={cn("font-mono font-semibold", textClass)}>
                      {tier}
                    </span>
                    <span className="font-mono text-text-primary">
                      {bucket.solved} / {bucket.total} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-background">
                    <div
                      className={cn("h-full rounded-full transition-all", barClass)}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}

            <div className="rounded-xl border border-dashed border-border-strong bg-background-secondary/40 p-3.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-medium text-text-primary">
                  Badge Completion
                </span>
                <span className="font-mono text-accent-primary">
                  {snapshot.earnedBadgesCount} / {snapshot.achievements.length}
                </span>
              </div>
              <Link
                href="/achievements"
                className="mt-2 inline-flex items-center gap-1 font-medium text-accent-secondary hover:underline"
              >
                Inspect 3D Badge Orbit
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Module-by-Module Completion Telemetry */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-2">
          <div>
            <CardTitle className="text-base">
              Module-by-Module Telemetry (Modules 1–{coreModules.length})
            </CardTitle>
            <CardDescription>
              Lesson completion rate across every live curriculum module.
            </CardDescription>
          </div>
          <Link
            href="/roadmap"
            className="text-xs font-medium text-accent-secondary hover:underline"
          >
            Full Roadmap
          </Link>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {coreModules.map((mod) => (
              <Link
                key={mod.slug}
                href={
                  mod.nextLessonSlug
                    ? `/learn/python/${mod.nextLessonSlug}`
                    : "/learn/python"
                }
                className="group/mcard relative overflow-hidden rounded-xl border border-border bg-background-secondary/65 p-3.5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-accent-primary/60 hover:bg-card hover:shadow-[0_14px_32px_-14px_rgba(139,92,246,0.38)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-accent-secondary to-accent-primary transition-transform duration-300 ease-out group-hover/mcard:scale-x-100"
                />
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-accent-secondary">
                    M{String(mod.moduleId).padStart(2, "0")}
                  </span>
                  <span className="text-text-primary">{mod.percentage}%</span>
                </div>
                <p className="mt-1 truncate text-xs font-semibold text-text-primary group-hover/mcard:text-accent-primary">
                  {mod.title}
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-text-secondary">
                  {mod.completedLessons}/{mod.availableLessons} lessons
                </p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-background">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all",
                      mod.percentage === 100
                        ? "bg-success"
                        : "bg-accent-primary"
                    )}
                    style={{ width: `${mod.percentage}%` }}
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
