import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Lock,
  ShieldCheck,
  Terminal,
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
import type { AchievementsSnapshot } from "@/lib/progress";
import { cn } from "@/lib/utils";
import { BadgeIcon } from "./BadgeIcon";
import { BadgeOrbit3D } from "./BadgeOrbit3D";

function formatEarnedDate(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Unlocked";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function AchievementsView({
  snapshot,
}: {
  snapshot: AchievementsSnapshot;
}) {
  const earnedBadges = snapshot.achievements.filter((a) => a.earned);
  const lockedBadges = snapshot.achievements.filter((a) => !a.earned);
  const totalPossibleBadgeXp = snapshot.achievements.reduce(
    (sum, b) => sum + b.xpReward,
    0
  );
  const remainingBadgeXp = Math.max(
    0,
    totalPossibleBadgeXp - snapshot.earnedBadgeXp
  );
  const unlockPct =
    snapshot.totalCount > 0
      ? Math.round((snapshot.earnedCount / snapshot.totalCount) * 100)
      : 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={snapshot.isDemoMode ? "warning" : "primary"}>
              {snapshot.isDemoMode
                ? "Demo Mode Preview"
                : "Protected Achievements"}
            </Badge>
            <Badge variant="success">
              {snapshot.earnedCount} / {snapshot.totalCount} Badges Earned
            </Badge>
            <Badge variant="outline" className="font-mono text-[11px]">
              +{totalPossibleBadgeXp} Total Badge XP
            </Badge>
          </div>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
            Achievements &amp; Badges
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Badges are verified and awarded automatically through the protected{" "}
            <code className="rounded bg-card px-1.5 py-0.5 font-mono text-xs text-accent-secondary">
              award_user_achievement()
            </code>{" "}
            Supabase function—never from client writes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link href="/dashboard" className={buttonVariants("outline", "sm")}>
            Dashboard
          </Link>
          <Link href="/learn/python" className={buttonVariants("primary", "sm")}>
            Continue Learning
          </Link>
        </div>
      </div>

      {/* Developer-Style Summary KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          {
            code: "01 // UNLOCKED",
            label: "Unlocked Badges",
            value: `${snapshot.earnedCount} / ${snapshot.totalCount}`,
            sub: `${unlockPct}% completion`,
            icon: Award,
            iconClass:
              "border-accent-primary/35 bg-accent-primary/10 text-accent-primary group-hover/kpi:border-accent-primary/65 group-hover/kpi:bg-accent-primary/20",
            orbClass: "bg-accent-primary/40",
            topBar: "from-accent-secondary via-accent-primary to-success",
            cardHover:
              "hover:border-accent-primary/60 hover:shadow-[0_16px_38px_-14px_rgba(139,92,246,0.42)]",
            valueHover: "group-hover/kpi:text-accent-primary",
          },
          {
            code: "02 // BONUS XP",
            label: "Badge Bonus XP",
            value: `+${snapshot.earnedBadgeXp} XP`,
            sub: `+${remainingBadgeXp} XP unlockable`,
            icon: Zap,
            iconClass:
              "border-success/35 bg-success/10 text-success group-hover/kpi:border-success/65 group-hover/kpi:bg-success/20",
            orbClass: "bg-success/35",
            topBar: "from-success to-accent-secondary",
            cardHover:
              "hover:border-success/60 hover:shadow-[0_16px_38px_-14px_rgba(34,197,94,0.38)]",
            valueHover: "group-hover/kpi:text-success",
          },
          {
            code: "03 // PROFILE",
            label: "Total Profile XP",
            value: `${snapshot.totalXp} XP`,
            sub: "Verified server-side XP",
            icon: ShieldCheck,
            iconClass:
              "border-accent-secondary/35 bg-accent-secondary/10 text-accent-secondary group-hover/kpi:border-accent-secondary/65 group-hover/kpi:bg-accent-secondary/20",
            orbClass: "bg-accent-secondary/35",
            topBar: "from-accent-secondary to-accent-primary",
            cardHover:
              "hover:border-accent-secondary/60 hover:shadow-[0_16px_38px_-14px_rgba(59,130,246,0.38)]",
            valueHover: "group-hover/kpi:text-accent-secondary",
          },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Card
              key={stat.label}
              className={cn(
                "group/kpi relative overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1",
                stat.cardHover
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r transition-transform duration-300 ease-out group-hover/kpi:scale-x-100",
                  stat.topBar
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full blur-2xl opacity-0 transition-opacity duration-300 group-hover/kpi:opacity-75",
                  stat.orbClass
                )}
              />
              <CardContent className="relative flex items-center justify-between gap-3 p-4">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-text-secondary/80">
                    {stat.code}
                  </p>
                  <p className="mt-1 text-xs text-text-secondary">
                    {stat.label}
                  </p>
                  <p
                    className={cn(
                      "mt-1 font-mono text-xl font-semibold text-text-primary transition-colors",
                      stat.valueHover
                    )}
                  >
                    {stat.value}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-text-secondary">
                    {stat.sub}
                  </p>
                </div>
                <span
                  className={cn(
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ease-out group-hover/kpi:scale-110 group-hover/kpi:-rotate-6",
                    stat.iconClass
                  )}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Interactive 3D Badge Orbit Showcase */}
      <BadgeOrbit3D
        achievements={snapshot.achievements}
        totalXp={snapshot.totalXp}
        earnedBadgeXp={snapshot.earnedBadgeXp}
        variant="full"
      />

      {/* Earned Badges Section */}
      <section aria-labelledby="earned-heading" className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-success">$</span>
            <h2
              id="earned-heading"
              className="text-lg font-semibold text-text-primary"
            >
              Earned Badges ({earnedBadges.length})
            </h2>
          </div>
          <span className="font-mono text-xs text-text-secondary">
            status: verified
          </span>
        </div>

        {earnedBadges.length === 0 ? (
          <EmptyState
            icon={<Award className="h-5 w-5 text-text-secondary" aria-hidden="true" />}
            title="No badges earned yet"
            description={
              snapshot.isDemoMode
                ? "You are in Demo Mode where progress and badges are not saved. Connect Supabase and complete Lesson 1.1 to unlock your first badge."
                : "Complete Lesson 1.1 (What is Programming?) or pass your first Practice problem to unlock your first badge."
            }
            action={
              <Link
                href="/learn/python/what-is-programming"
                className={buttonVariants("primary", "sm")}
              >
                Start Lesson 1.1
              </Link>
            }
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {earnedBadges.map((badge, index) => {
              const badgeNum = String(index + 1).padStart(2, "0");
              return (
                <Card
                  key={badge.slug}
                  className="group/badge relative overflow-hidden border-success/45 bg-success/5 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-success/75 hover:shadow-[0_18px_40px_-14px_rgba(34,197,94,0.45)]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-success via-accent-secondary to-accent-primary transition-transform duration-300 ease-out group-hover/badge:scale-x-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-success/35 blur-2xl opacity-0 transition-opacity duration-300 group-hover/badge:opacity-75"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-2 right-3 select-none font-mono text-5xl font-bold tracking-tighter text-success/10 transition-all duration-300 group-hover/badge:scale-110 group-hover/badge:text-success/20"
                  >
                    {badgeNum}
                  </span>

                  <CardHeader className="relative pb-2">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-success/50 bg-success/15 text-success transition-all duration-300 ease-out group-hover/badge:scale-110 group-hover/badge:-rotate-6">
                          <BadgeIcon iconName={badge.iconName} className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <CardTitle className="text-base transition-colors group-hover/badge:text-success">
                              {badge.title}
                            </CardTitle>
                            <span className="rounded border border-success/30 bg-background/70 px-1.5 py-0.5 font-mono text-[10px] text-success">
                              #{badge.slug}
                            </span>
                          </div>
                          <p className="mt-0.5 font-mono text-[11px] text-success">
                            Earned on {formatEarnedDate(badge.earnedAt)}
                          </p>
                        </div>
                      </div>
                      <Badge variant="success" className="shrink-0 font-mono">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        +{badge.xpReward} XP
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="relative space-y-2 text-xs text-text-secondary">
                    <p className="text-text-primary">{badge.description}</p>
                    <div className="rounded-lg border border-success/25 bg-background/55 px-3 py-2 font-mono text-[11px]">
                      <span className="text-success">✓ passed:</span>{" "}
                      <span className="text-text-secondary">
                        {badge.requirementText}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </section>

      {/* Locked Badges Section */}
      <section aria-labelledby="locked-heading" className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-accent-primary" aria-hidden="true" />
            <h2
              id="locked-heading"
              className="text-lg font-semibold text-text-primary"
            >
              Locked Badges ({lockedBadges.length})
            </h2>
          </div>
          <span className="font-mono text-xs text-text-secondary">
            {lockedBadges.length > 0 ? "status: pending_unlock" : "all unlocked"}
          </span>
        </div>

        {lockedBadges.length === 0 ? (
          <Card className="border-success/45 bg-success/10">
            <CardContent className="flex items-center gap-3 p-5 text-sm text-text-primary">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-success" aria-hidden="true" />
              <span>
                Congratulations! You have unlocked every available badge.
              </span>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {lockedBadges.map((badge, index) => {
              const badgeNum = String(earnedBadges.length + index + 1).padStart(
                2,
                "0"
              );
              const pct =
                badge.progressTarget > 0
                  ? Math.min(
                      100,
                      Math.round(
                        (badge.progressCurrent / badge.progressTarget) * 100
                      )
                    )
                  : 0;

              return (
                <Card
                  key={badge.slug}
                  className="group/lock relative overflow-hidden bg-card/85 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-accent-primary/60 hover:bg-card hover:shadow-[0_18px_40px_-14px_rgba(139,92,246,0.4)]"
                >
                  {/* Animated developer top bar */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-accent-secondary via-accent-primary to-success transition-transform duration-300 ease-out group-hover/lock:scale-x-100"
                  />
                  {/* Ambient corner orb */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-accent-primary/35 blur-2xl opacity-0 transition-opacity duration-300 group-hover/lock:opacity-75"
                  />
                  {/* Faint gradient wash */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent-primary/10 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover/lock:opacity-100"
                  />
                  {/* Monospace watermark index */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-2 right-3 select-none font-mono text-5xl font-bold tracking-tighter text-text-secondary/10 transition-all duration-300 group-hover/lock:scale-110 group-hover/lock:text-accent-primary/20"
                  >
                    {badgeNum}
                  </span>

                  <CardHeader className="relative pb-2">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-strong bg-background-secondary text-text-secondary transition-all duration-300 ease-out group-hover/lock:scale-110 group-hover/lock:-rotate-6 group-hover/lock:border-accent-primary/50 group-hover/lock:bg-accent-primary/15 group-hover/lock:text-accent-primary">
                          <BadgeIcon iconName={badge.iconName} className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <CardTitle className="flex items-center gap-2 text-base transition-colors group-hover/lock:text-accent-primary">
                              {badge.title}
                            </CardTitle>
                            <span className="rounded border border-border bg-background-secondary/80 px-1.5 py-0.5 font-mono text-[10px] text-text-secondary transition-colors group-hover/lock:border-accent-secondary/40 group-hover/lock:text-accent-secondary">
                              #{badge.slug}
                            </span>
                          </div>
                          <CardDescription className="mt-0.5">
                            {badge.description}
                          </CardDescription>
                        </div>
                      </div>
                      <Badge
                        variant="outline"
                        className="shrink-0 font-mono transition-colors group-hover/lock:border-accent-primary/50 group-hover/lock:text-accent-primary"
                      >
                        <Lock className="h-3 w-3" aria-hidden="true" />
                        +{badge.xpReward} XP
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent className="relative space-y-3 text-xs">
                    <div className="rounded-lg border border-border bg-background-secondary/75 p-3 transition-colors group-hover/lock:border-border-strong">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-accent-secondary">
                        {"// unlock_condition"}
                      </p>
                      <p className="mt-1 text-text-secondary group-hover/lock:text-text-primary/90">
                        {badge.requirementText}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] text-text-secondary">
                        <span className="font-mono">progress</span>
                        <span className="font-mono font-medium text-text-primary">
                          {badge.progressLabel} ({pct}%)
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-background-secondary">
                        <div
                          className={cn(
                            "h-full rounded-full transition-all duration-300",
                            pct > 0
                              ? "bg-gradient-to-r from-accent-secondary to-accent-primary"
                              : "bg-transparent"
                          )}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    <div className="pt-1">
                      <Link
                        href={badge.actionHref}
                        className="inline-flex items-center gap-1.5 font-medium text-accent-secondary transition-all duration-200 hover:text-accent-primary group-hover/lock:translate-x-1"
                      >
                        {badge.actionLabel}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/lock:translate-x-0.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
