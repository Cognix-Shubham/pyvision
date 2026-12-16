import Link from "next/link";
import {
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  GraduationCap,
  Lock,
  Mail,
  Settings,
  User,
  Zap,
} from "lucide-react";
import { BadgeIcon, BadgeOrbit3D } from "@/components/dashboard";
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

export function ProfileView({ snapshot }: { snapshot: DashboardSnapshot }) {
  const earnedBadges = snapshot.achievements.filter((a) => a.earned);
  const isPythonCourseCompleted =
    snapshot.totalCurriculumLessons > 0 &&
    snapshot.completedLessonsCount >= snapshot.totalCurriculumLessons;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={snapshot.isDemoMode ? "warning" : "success"}>
              {snapshot.isDemoMode
                ? "Demo Mode Preview"
                : "Authenticated Profile"}
            </Badge>
            <Badge variant="primary" className="capitalize">
              <GraduationCap className="h-3 w-3" aria-hidden="true" />
              Level: {snapshot.learningLevel}
            </Badge>
          </div>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
            {snapshot.fullName}
          </h1>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-text-secondary">
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            {snapshot.email || "Demo Mode — no signed-in email"}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/settings"
            className={buttonVariants(
              "outline",
              "sm",
              "transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-primary/50 hover:shadow-[0_6px_18px_-6px_rgba(139,92,246,0.35)]"
            )}
          >
            <Settings className="h-4 w-4" aria-hidden="true" />
            Edit Settings
          </Link>
          <Link
            href="/dashboard"
            className={buttonVariants(
              "primary",
              "sm",
              "transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-6px_rgba(139,92,246,0.55)]"
            )}
          >
            Back to Dashboard
          </Link>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Total XP",
            value: `${snapshot.totalXp} XP`,
            subtext: "Earned from real lessons, quizzes, practice & badges",
            icon: Zap,
            iconBox:
              "border-accent-primary/30 bg-accent-primary/10 text-accent-primary group-hover/pstat:border-accent-primary/60 group-hover/pstat:bg-accent-primary/20",
            orb: "bg-accent-primary/40",
            topBar: "bg-gradient-to-r from-accent-primary to-accent-secondary",
            hoverCard:
              "hover:border-accent-primary/60 hover:shadow-[0_16px_36px_-14px_rgba(139,92,246,0.42)]",
            valueHover: "group-hover/pstat:text-accent-primary",
          },
          {
            label: "Completed Courses",
            value: String(isPythonCourseCompleted ? 1 : 0),
            subtext: `${snapshot.completedLessonsCount} / ${snapshot.totalCurriculumLessons} lessons finished`,
            icon: BookOpen,
            iconBox:
              "border-accent-secondary/30 bg-accent-secondary/10 text-accent-secondary group-hover/pstat:border-accent-secondary/60 group-hover/pstat:bg-accent-secondary/20",
            orb: "bg-accent-secondary/40",
            topBar: "bg-gradient-to-r from-accent-secondary to-accent-primary",
            hoverCard:
              "hover:border-accent-secondary/60 hover:shadow-[0_16px_36px_-14px_rgba(59,130,246,0.42)]",
            valueHover: "group-hover/pstat:text-accent-secondary",
          },
          {
            label: "Achievements",
            value: `${snapshot.earnedBadgesCount} / ${snapshot.achievements.length}`,
            subtext: "Verified via protected Supabase RPC",
            icon: Award,
            iconBox:
              "border-success/30 bg-success/10 text-success group-hover/pstat:border-success/60 group-hover/pstat:bg-success/20",
            orb: "bg-success/35",
            topBar: "bg-gradient-to-r from-success to-accent-secondary",
            hoverCard:
              "hover:border-success/60 hover:shadow-[0_16px_36px_-14px_rgba(34,197,94,0.38)]",
            valueHover: "group-hover/pstat:text-success",
          },
          {
            label: "Daily Streak",
            value: `${snapshot.currentStreak} ${snapshot.currentStreak === 1 ? "day" : "days"}`,
            subtext: `Longest: ${snapshot.longestStreak} ${snapshot.longestStreak === 1 ? "day" : "days"}`,
            icon: Flame,
            iconBox:
              "border-warning/30 bg-warning/10 text-warning group-hover/pstat:border-warning/60 group-hover/pstat:bg-warning/20",
            orb: "bg-warning/35",
            topBar: "bg-gradient-to-r from-warning to-accent-primary",
            hoverCard:
              "hover:border-warning/60 hover:shadow-[0_16px_36px_-14px_rgba(245,158,11,0.38)]",
            valueHover: "group-hover/pstat:text-warning",
          },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Card
              key={stat.label}
              className={cn(
                "group/pstat relative overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1",
                stat.hoverCard
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-300 ease-out group-hover/pstat:scale-x-100",
                  stat.topBar
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full blur-2xl opacity-0 transition-opacity duration-300 group-hover/pstat:opacity-70",
                  stat.orb
                )}
              />
              <CardContent className="relative p-5">
                <div className="flex items-center justify-between text-xs text-text-secondary">
                  <span className="font-medium transition-colors group-hover/pstat:text-text-primary">
                    {stat.label}
                  </span>
                  <span
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-lg border transition-all duration-300 ease-out group-hover/pstat:scale-110 group-hover/pstat:rotate-6",
                      stat.iconBox
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p
                  className={cn(
                    "mt-2 origin-left text-2xl font-semibold text-text-primary transition-all duration-300 group-hover/pstat:scale-105",
                    stat.valueHover
                  )}
                >
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-text-secondary">{stat.subtext}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Account Details & Course Status */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="group/acc relative overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-primary/50 hover:shadow-[0_14px_32px_-14px_rgba(139,92,246,0.3)] lg:col-span-5">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-accent-primary/30 blur-2xl opacity-0 transition-opacity duration-300 group-hover/acc:opacity-70"
          />
          <CardHeader className="relative">
            <CardTitle className="flex items-center gap-2 text-base">
              <User
                className="h-4 w-4 text-accent-primary transition-transform duration-300 group-hover/acc:scale-110"
                aria-hidden="true"
              />
              Account Summary
            </CardTitle>
            <CardDescription>
              {snapshot.isDemoMode
                ? "Demo Mode displays empty profile defaults."
                : "Stored securely in public.profiles with Row Level Security."}
            </CardDescription>
          </CardHeader>
          <CardContent className="relative space-y-1.5 text-sm">
            <div className="-mx-2.5 flex items-center justify-between rounded-lg border-b border-border px-2.5 py-2 transition-all duration-200 hover:translate-x-1 hover:bg-background-secondary/80">
              <span className="text-text-secondary">Full Name</span>
              <span className="font-medium text-text-primary">
                {snapshot.fullName}
              </span>
            </div>
            <div className="-mx-2.5 flex items-center justify-between rounded-lg border-b border-border px-2.5 py-2 transition-all duration-200 hover:translate-x-1 hover:bg-background-secondary/80">
              <span className="text-text-secondary">Email</span>
              <span className="font-medium text-text-primary">
                {snapshot.email || "Not signed in"}
              </span>
            </div>
            <div className="-mx-2.5 flex items-center justify-between rounded-lg border-b border-border px-2.5 py-2 transition-all duration-200 hover:translate-x-1 hover:bg-background-secondary/80">
              <span className="text-text-secondary">Learning Level</span>
              <Badge variant="outline" className="capitalize">
                {snapshot.learningLevel}
              </Badge>
            </div>
            <div className="-mx-2.5 flex items-center justify-between rounded-lg px-2.5 py-2 transition-all duration-200 hover:translate-x-1 hover:bg-background-secondary/80">
              <span className="text-text-secondary">Practice Solved</span>
              <span className="font-medium text-text-primary">
                {snapshot.solvedPracticeCount} / {snapshot.totalPracticeCount}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="group/cp relative overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-secondary/50 hover:shadow-[0_14px_32px_-14px_rgba(59,130,246,0.3)] lg:col-span-7">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-accent-secondary/30 blur-2xl opacity-0 transition-opacity duration-300 group-hover/cp:opacity-70"
          />
          <CardHeader className="relative">
            <CardTitle className="flex items-center gap-2 text-base">
              <BookOpen
                className="h-4 w-4 text-accent-secondary transition-transform duration-300 group-hover/cp:scale-110"
                aria-hidden="true"
              />
              Course Progress &amp; Completion
            </CardTitle>
            <CardDescription>
              Courses remain &ldquo;In Progress&rdquo; until every lesson in the
              track is completed.
            </CardDescription>
          </CardHeader>
          <CardContent className="relative space-y-4">
            <div className="rounded-xl border border-border bg-background-secondary/70 p-4 transition-all duration-300 hover:border-accent-secondary/45 hover:bg-background-secondary">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-text-primary">
                    {snapshot.currentCourseTitle}
                  </p>
                  <p className="text-xs text-text-secondary">
                    {snapshot.completedLessonsCount} /{" "}
                    {snapshot.totalAvailableLessons} unlocked core lessons (
                    {snapshot.totalCurriculumLessons} total planned)
                  </p>
                </div>
                <Badge
                  variant={
                    isPythonCourseCompleted
                      ? "success"
                      : snapshot.completedLessonsCount > 0
                        ? "primary"
                        : "outline"
                  }
                >
                  {isPythonCourseCompleted
                    ? "Completed"
                    : snapshot.completedLessonsCount > 0
                      ? "In Progress"
                      : "Not Started"}
                </Badge>
              </div>

              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-background">
                <div
                  className="h-full rounded-full bg-accent-primary transition-all"
                  style={{ width: `${snapshot.overallProgressPct}%` }}
                />
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <Link
                  href={snapshot.continueLearning.href}
                  className={buttonVariants("primary", "sm")}
                >
                  {snapshot.continueLearning.ctaLabel}
                </Link>
                <Link
                  href="/projects"
                  className={buttonVariants("outline", "sm")}
                >
                  Guided Projects
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Achievements Preview */}
      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-2">
          <div>
            <CardTitle className="flex items-center gap-2 text-base">
              <Award className="h-4 w-4 text-accent-primary" aria-hidden="true" />
              Achievements ({earnedBadges.length} / {snapshot.achievements.length})
            </CardTitle>
            <CardDescription>
              Badges earned from real lesson and practice milestones.
            </CardDescription>
          </div>
          <Link
            href="/achievements"
            className="text-xs font-medium text-accent-secondary hover:underline"
          >
            View Requirements
          </Link>
        </CardHeader>
        <CardContent className="space-y-4">
          <BadgeOrbit3D
            achievements={snapshot.achievements}
            totalXp={snapshot.totalXp}
            earnedBadgeXp={earnedBadges.reduce((s, b) => s + b.xpReward, 0)}
            variant="compact"
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {snapshot.achievements.map((badge) => (
              <Link
                key={badge.slug}
                href="/achievements"
                className={cn(
                  "group/pbadge relative flex flex-col justify-between overflow-hidden rounded-xl border p-3.5 text-xs transition-all duration-300 ease-out hover:-translate-y-1.5",
                  badge.earned
                    ? "border-success/45 bg-success/10 hover:border-success/75 hover:shadow-[0_14px_30px_-12px_rgba(34,197,94,0.4)]"
                    : "border-border bg-background-secondary/60 opacity-80 hover:border-accent-primary/55 hover:bg-card hover:opacity-100 hover:shadow-[0_14px_30px_-12px_rgba(139,92,246,0.35)]"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-300 ease-out group-hover/pbadge:scale-x-100",
                    badge.earned
                      ? "bg-gradient-to-r from-success to-accent-secondary"
                      : "bg-gradient-to-r from-accent-secondary to-accent-primary"
                  )}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute -right-4 -top-4 h-14 w-14 rounded-full blur-xl opacity-0 transition-opacity duration-300 group-hover/pbadge:opacity-75",
                    badge.earned ? "bg-success/35" : "bg-accent-primary/35"
                  )}
                />
                <div className="relative">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={cn(
                        "flex h-8 w-8 items-center justify-center rounded-lg border transition-all duration-300 ease-out group-hover/pbadge:scale-110 group-hover/pbadge:-rotate-6",
                        badge.earned
                          ? "border-success/50 bg-success/15 text-success"
                          : "border-border bg-background text-text-secondary group-hover/pbadge:border-accent-primary/50 group-hover/pbadge:text-accent-primary"
                      )}
                    >
                      <BadgeIcon iconName={badge.iconName} className="h-4 w-4" />
                    </div>
                    {badge.earned ? (
                      <CheckCircle2
                        className="h-4 w-4 text-success"
                        aria-hidden="true"
                      />
                    ) : (
                      <Lock
                        className="h-3.5 w-3.5 text-text-secondary transition-colors group-hover/pbadge:text-accent-primary"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <p className="mt-2.5 font-semibold text-text-primary transition-colors group-hover/pbadge:text-accent-primary">
                    {badge.title}
                  </p>
                  <p className="mt-1 text-[11px] text-text-secondary">
                    {badge.earned ? `+${badge.xpReward} XP earned` : badge.progressLabel}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
