"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Lock,
  MousePointerClick,
  Orbit,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { AchievementStatusItem } from "@/lib/progress";
import { cn } from "@/lib/utils";
import { BadgeIcon } from "./BadgeIcon";

export interface BadgeOrbit3DProps {
  achievements: AchievementStatusItem[];
  totalXp?: number;
  earnedBadgeXp?: number;
  variant?: "full" | "compact" | "mini";
  className?: string;
}

interface OrbitRingProps {
  badges: AchievementStatusItem[];
  radiusPx: number;
  tiltDeg: number;
  durationSec: number;
  direction: "cw" | "ccw";
  isPaused: boolean;
  selectedSlug: string | null;
  compactNode?: boolean;
  ringColorClass: string;
  onSelect: (badge: AchievementStatusItem) => void;
  onHoverChange: (badge: AchievementStatusItem | null) => void;
}

function OrbitRing({
  badges,
  radiusPx,
  tiltDeg,
  durationSec,
  direction,
  isPaused,
  selectedSlug,
  compactNode = false,
  ringColorClass,
  onSelect,
  onHoverChange,
}: OrbitRingProps) {
  if (badges.length === 0) return null;
  const diameter = radiusPx * 2;

  return (
    <div
      className="pointer-events-none absolute left-1/2 top-1/2"
      style={{
        width: `${diameter}px`,
        height: `${diameter}px`,
        transformStyle: "preserve-3d",
        transform: `translate(-50%, -50%) rotateX(${tiltDeg}deg)`,
      }}
    >
      {/* Orbital path track ring */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 rounded-full border border-dashed transition-colors duration-300",
          ringColorClass
        )}
      />

      {/* Rotating orbital plane */}
      <div
        className={cn(
          "absolute inset-0",
          direction === "cw" ? "orbit-cw" : "orbit-ccw",
          isPaused && "orbit-paused"
        )}
        style={{
          transformStyle: "preserve-3d",
          ["--orbit-duration" as string]: `${durationSec}s`,
        }}
      >
        {badges.map((badge, idx) => {
          const angle = (360 / badges.length) * idx;
          const isSelected = selectedSlug === badge.slug;

          return (
            <div
              key={badge.slug}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transformStyle: "preserve-3d",
                transform: `translate(-50%, -50%) rotateZ(${angle}deg) translateX(${radiusPx}px) rotateZ(-${angle}deg)`,
              }}
            >
              {/* Counter-rotate around Z so local orientation matches orbital plane */}
              <div
                className={cn(
                  direction === "cw" ? "orbit-ccw" : "orbit-cw",
                  isPaused && "orbit-paused"
                )}
                style={{
                  transformStyle: "preserve-3d",
                  ["--orbit-duration" as string]: `${durationSec}s`,
                }}
              >
                {/* Upright billboard tilt inverse */}
                <div
                  style={{
                    transformStyle: "preserve-3d",
                    transform: `rotateX(-${tiltDeg}deg)`,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => onSelect(badge)}
                    onMouseEnter={() => onHoverChange(badge)}
                    onMouseLeave={() => onHoverChange(null)}
                    onFocus={() => onHoverChange(badge)}
                    onBlur={() => onHoverChange(null)}
                    aria-label={`${badge.title} badge (${
                      badge.earned ? "Earned" : badge.progressLabel
                    })`}
                    className={cn(
                      "pointer-events-auto group/node relative flex items-center justify-center rounded-2xl border backdrop-blur-md transition-all duration-200 cursor-pointer focus-visible:scale-125",
                      compactNode ? "h-9 w-9 rounded-xl" : "h-12 w-12",
                      badge.earned
                        ? "border-success/75 bg-card/95 text-success shadow-[0_0_24px_-4px_rgba(34,197,94,0.65)] hover:scale-125 hover:border-success hover:bg-success/20"
                        : "border-accent-primary/45 bg-card/85 text-text-secondary shadow-[0_0_20px_-6px_rgba(139,92,246,0.45)] hover:scale-125 hover:border-accent-primary hover:bg-accent-primary/15 hover:text-accent-primary",
                      isSelected &&
                        (badge.earned
                          ? "scale-125 ring-2 ring-success/60"
                          : "scale-125 border-accent-primary text-accent-primary ring-2 ring-accent-primary/50")
                    )}
                  >
                    <BadgeIcon
                      iconName={badge.iconName}
                      className={compactNode ? "h-4 w-4" : "h-5 w-5"}
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full border text-[8px] font-bold shadow-xs",
                        compactNode && "h-3.5 w-3.5",
                        badge.earned
                          ? "border-success bg-success text-white"
                          : "border-border-strong bg-background text-text-secondary"
                      )}
                    >
                      {badge.earned ? "✓" : "•"}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function BadgeOrbit3D({
  achievements,
  totalXp = 0,
  earnedBadgeXp = 0,
  variant = "full",
  className,
}: BadgeOrbit3DProps) {
  const earnedBadges = React.useMemo(
    () => achievements.filter((b) => b.earned),
    [achievements]
  );
  const lockedBadges = React.useMemo(
    () => achievements.filter((b) => !b.earned),
    [achievements]
  );

  const defaultFocused = React.useMemo(
    () => earnedBadges[0] ?? lockedBadges[0] ?? achievements[0] ?? null,
    [achievements, earnedBadges, lockedBadges]
  );

  const [hoveredBadge, setHoveredBadge] =
    React.useState<AchievementStatusItem | null>(null);
  const [selectedBadge, setSelectedBadge] =
    React.useState<AchievementStatusItem | null>(defaultFocused);
  const [userPaused, setUserPaused] = React.useState(false);
  const [tiltEnabled, setTiltEnabled] = React.useState(true);
  const [mouseTilt, setMouseTilt] = React.useState({ rx: 0, ry: 0 });

  const activeBadge = hoveredBadge ?? selectedBadge ?? defaultFocused;
  const isOrbitPaused = userPaused || hoveredBadge !== null;

  const [innerRingBadges, outerRingBadges] = React.useMemo(() => {
    if (earnedBadges.length >= 2 && lockedBadges.length >= 2) {
      return [earnedBadges, lockedBadges];
    }
    return [achievements.slice(0, 5), achievements.slice(5)];
  }, [achievements, earnedBadges, lockedBadges]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tiltEnabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseTilt({
      rx: Math.round(-ny * 14 * 10) / 10,
      ry: Math.round(nx * 16 * 10) / 10,
    });
  };

  const handleMouseLeave = () => {
    setMouseTilt({ rx: 0, ry: 0 });
  };

  if (variant === "mini") {
    const miniBadges = achievements.slice(0, 6);
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-xl border border-border-strong bg-background-secondary/75 p-3",
          className
        )}
      >
        <div className="mb-1 flex items-center justify-between gap-2 text-[11px]">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent-secondary">
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
            3D Badge Orbit
          </span>
          <span className="truncate font-mono text-[10px] text-text-secondary">
            {hoveredBadge
              ? `${hoveredBadge.title} (+${hoveredBadge.xpReward} XP)`
              : `${earnedBadges.length}/${achievements.length} unlocked`}
          </span>
        </div>

        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative h-[132px] w-full overflow-hidden"
          style={{ perspective: "900px" }}
        >
          <div
            className="relative h-full w-full transition-transform duration-200 ease-out"
            style={{
              transformStyle: "preserve-3d",
              transform: `rotateX(${mouseTilt.rx * 0.6}deg) rotateY(${mouseTilt.ry * 0.6}deg)`,
            }}
          >
            {/* Central Mini Core */}
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-accent-primary/55 bg-card/95 text-center shadow-[0_0_25px_-5px_rgba(139,92,246,0.6)]"
              style={{ transform: "translate(-50%, -50%) translateZ(20px)" }}
            >
              <span className="font-mono text-xs font-bold leading-none text-text-primary">
                {earnedBadges.length}/{achievements.length}
              </span>
              <span className="mt-0.5 font-mono text-[8px] uppercase text-accent-primary">
                XP
              </span>
            </div>

            <OrbitRing
              badges={miniBadges}
              radiusPx={92}
              tiltDeg={68}
              durationSec={22}
              direction="cw"
              isPaused={isOrbitPaused}
              selectedSlug={activeBadge?.slug ?? null}
              compactNode
              ringColorClass="border-accent-primary/35"
              onSelect={(b) => setSelectedBadge(b)}
              onHoverChange={setHoveredBadge}
            />
          </div>
        </div>
      </div>
    );
  }

  if (variant === "compact") {
    const compactBadges = achievements.slice(0, 8);
    const activePct =
      activeBadge && activeBadge.progressTarget > 0
        ? Math.min(
            100,
            Math.round(
              (activeBadge.progressCurrent / activeBadge.progressTarget) * 100
            )
          )
        : 0;

    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl border border-border-strong bg-gradient-to-br from-card via-background-secondary/80 to-card p-4",
          className
        )}
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-success animate-pulse" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-text-primary">
              3D Trophy Orbit
            </span>
            <span className="rounded border border-accent-primary/35 bg-accent-primary/10 px-1.5 py-0.5 font-mono text-[10px] text-accent-primary">
              {earnedBadges.length}/{achievements.length} active
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              className="inline-flex items-center gap-1 rounded-lg border border-border bg-background/70 px-2 py-1 font-mono text-[10px] text-text-secondary transition-colors hover:border-accent-primary/50 hover:text-text-primary cursor-pointer"
            >
              {userPaused ? (
                <>
                  <Play className="h-3 w-3 text-success" aria-hidden="true" />
                  Play
                </>
              ) : (
                <>
                  <Pause className="h-3 w-3 text-warning" aria-hidden="true" />
                  Pause
                </>
              )}
            </button>
            <Link
              href="/achievements"
              className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-accent-secondary hover:underline"
            >
              Full 3D Arena
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="grid items-center gap-4 md:grid-cols-12">
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative h-[220px] w-full overflow-hidden rounded-xl border border-border/70 bg-background/60 md:col-span-7"
            style={{ perspective: "950px" }}
          >
            <div
              className="relative h-full w-full transition-transform duration-200 ease-out"
              style={{
                transformStyle: "preserve-3d",
                transform: `rotateX(${mouseTilt.rx * 0.75}deg) rotateY(${mouseTilt.ry * 0.75}deg)`,
              }}
            >
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-2xl border border-accent-primary/60 bg-card/95 text-center shadow-[0_0_32px_-6px_rgba(139,92,246,0.65)]"
                style={{ transform: "translate(-50%, -50%) translateZ(24px)" }}
              >
                <span className="font-mono text-sm font-bold text-text-primary">
                  {earnedBadges.length}/{achievements.length}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-wider text-accent-secondary">
                  +{earnedBadgeXp} XP
                </span>
              </div>

              <OrbitRing
                badges={compactBadges}
                radiusPx={128}
                tiltDeg={65}
                durationSec={26}
                direction="cw"
                isPaused={isOrbitPaused}
                selectedSlug={activeBadge?.slug ?? null}
                compactNode
                ringColorClass="border-accent-primary/40"
                onSelect={(b) => setSelectedBadge(b)}
                onHoverChange={setHoveredBadge}
              />
            </div>
          </div>

          {activeBadge ? (
            <div className="space-y-3 rounded-xl border border-border bg-background/65 p-4 text-xs md:col-span-5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border",
                      activeBadge.earned
                        ? "border-success/50 bg-success/15 text-success"
                        : "border-accent-primary/45 bg-accent-primary/12 text-accent-primary"
                    )}
                  >
                    <BadgeIcon iconName={activeBadge.iconName} className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-text-primary">
                      {activeBadge.title}
                    </p>
                    <p className="font-mono text-[10px] text-accent-secondary">
                      #{activeBadge.slug}
                    </p>
                  </div>
                </div>
                <Badge
                  variant={activeBadge.earned ? "success" : "outline"}
                  className="font-mono text-[10px]"
                >
                  +{activeBadge.xpReward} XP
                </Badge>
              </div>
              <p className="text-text-secondary">{activeBadge.description}</p>
              <div className="space-y-1">
                <div className="flex items-center justify-between font-mono text-[10px] text-text-secondary">
                  <span>{activeBadge.earned ? "status: earned" : "progress"}</span>
                  <span className="text-text-primary">{activePct}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-background-secondary">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-300",
                      activeBadge.earned ? "bg-success" : "bg-accent-primary"
                    )}
                    style={{ width: `${activeBadge.earned ? 100 : activePct}%` }}
                  />
                </div>
              </div>
              <Link
                href={activeBadge.actionHref}
                className="inline-flex items-center gap-1 font-medium text-accent-secondary hover:underline"
              >
                {activeBadge.actionLabel}
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          ) : null}
        </div>
      </div>
    );
  }

  // Full Showcase ("full" variant on /achievements)
  const activePct =
    activeBadge && activeBadge.progressTarget > 0
      ? Math.min(
          100,
          Math.round(
            (activeBadge.progressCurrent / activeBadge.progressTarget) * 100
          )
        )
      : 0;

  return (
    <section
      aria-label="Interactive 3D badge orbit showcase"
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border-strong bg-gradient-to-b from-card via-background-secondary/90 to-card shadow-[0_20px_50px_-24px_rgba(139,92,246,0.35)]",
        className
      )}
    >
      {/* Top developer telemetry toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 bg-background/50 px-4 py-3 backdrop-blur-sm sm:px-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-primary/35 bg-accent-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent-primary">
            <Orbit className="h-3.5 w-3.5" aria-hidden="true" />
            3D_BADGE_ORBIT
          </span>
          <span className="hidden font-mono text-xs text-text-secondary sm:inline">
            hover or click any node to inspect
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setTiltEnabled((t) => !t)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer",
              tiltEnabled
                ? "border-accent-secondary/45 bg-accent-secondary/10 text-accent-secondary"
                : "border-border bg-card text-text-secondary hover:text-text-primary"
            )}
          >
            <MousePointerClick className="h-3 w-3" aria-hidden="true" />
            3D Tilt: {tiltEnabled ? "ON" : "OFF"}
          </button>

          <button
            type="button"
            onClick={() => setUserPaused((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-text-secondary transition-colors hover:border-accent-primary/50 hover:text-text-primary cursor-pointer"
          >
            {userPaused ? (
              <>
                <Play className="h-3 w-3 text-success" aria-hidden="true" />
                Resume Orbit
              </>
            ) : (
              <>
                <Pause className="h-3 w-3 text-warning" aria-hidden="true" />
                Pause Orbit
              </>
            )}
          </button>
        </div>
      </div>

      {/* 3D Perspective Orbital Arena */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative h-[330px] w-full overflow-hidden sm:h-[380px]"
        style={{ perspective: "1100px" }}
      >
        {/* Subtle ambient radial space glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.16),transparent_62%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-secondary/15 blur-3xl"
        />

        {/* Responsive scale container so outer ring fits cleanly on phones too */}
        <div className="h-full w-full scale-[0.74] sm:scale-95 md:scale-100">
          <div
            className="relative h-full w-full transition-transform duration-200 ease-out"
            style={{
              transformStyle: "preserve-3d",
              transform: `rotateX(${mouseTilt.rx}deg) rotateY(${mouseTilt.ry}deg)`,
            }}
          >
            {/* Floating Central XP Core */}
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="orbit-core-float flex h-24 w-24 flex-col items-center justify-center rounded-full border border-accent-primary/60 bg-card/95 p-2 text-center shadow-[0_0_45px_-6px_rgba(139,92,246,0.75)] backdrop-blur-md">
                <Sparkles
                  className="h-4 w-4 text-accent-primary"
                  aria-hidden="true"
                />
                <span className="mt-1 font-mono text-base font-bold leading-none text-text-primary">
                  {earnedBadges.length}/{achievements.length}
                </span>
                <span className="mt-1 font-mono text-[9px] uppercase tracking-wider text-accent-secondary">
                  {totalXp} XP
                </span>
              </div>
            </div>

            {/* Inner Concentric Orbit Ring */}
            <OrbitRing
              badges={innerRingBadges}
              radiusPx={112}
              tiltDeg={64}
              durationSec={24}
              direction="cw"
              isPaused={isOrbitPaused}
              selectedSlug={activeBadge?.slug ?? null}
              ringColorClass="border-success/45 shadow-[0_0_24px_-8px_rgba(34,197,94,0.4)]"
              onSelect={(b) => setSelectedBadge(b)}
              onHoverChange={setHoveredBadge}
            />

            {/* Outer Concentric Orbit Ring */}
            <OrbitRing
              badges={outerRingBadges}
              radiusPx={184}
              tiltDeg={66}
              durationSec={36}
              direction="ccw"
              isPaused={isOrbitPaused}
              selectedSlug={activeBadge?.slug ?? null}
              ringColorClass="border-accent-primary/40 shadow-[0_0_30px_-10px_rgba(139,92,246,0.35)]"
              onSelect={(b) => setSelectedBadge(b)}
              onHoverChange={setHoveredBadge}
            />
          </div>
        </div>

        {/* Status badge bottom-left overlay */}
        <div className="pointer-events-none absolute bottom-3 left-4 hidden items-center gap-2 rounded-full border border-border bg-background/75 px-3 py-1 font-mono text-[10px] text-text-secondary backdrop-blur-sm sm:inline-flex">
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              isOrbitPaused ? "bg-warning" : "bg-success animate-pulse"
            )}
          />
          {isOrbitPaused ? "orbit: paused" : "orbit: 3d-active"}
        </div>
      </div>

      {/* Live Developer Inspector Bar */}
      {activeBadge ? (
        <div className="border-t border-border/80 bg-background/60 px-4 py-3.5 backdrop-blur-sm sm:px-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <div
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border",
                  activeBadge.earned
                    ? "border-success/55 bg-success/15 text-success"
                    : "border-accent-primary/45 bg-accent-primary/15 text-accent-primary"
                )}
              >
                <BadgeIcon iconName={activeBadge.iconName} className="h-5 w-5" />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold text-text-primary">
                    {activeBadge.title}
                  </p>
                  <span className="rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[10px] text-accent-secondary">
                    #{activeBadge.slug}
                  </span>
                  <Badge
                    variant={activeBadge.earned ? "success" : "outline"}
                    className="font-mono text-[10px]"
                  >
                    {activeBadge.earned ? (
                      <>
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        Earned · +{activeBadge.xpReward} XP
                      </>
                    ) : (
                      <>
                        <Lock className="h-3 w-3" aria-hidden="true" />
                        Locked · +{activeBadge.xpReward} XP
                      </>
                    )}
                  </Badge>
                </div>
                <p className="mt-1 text-xs text-text-secondary">
                  {activeBadge.requirementText}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-4">
              <div className="w-32 space-y-1">
                <div className="flex items-center justify-between font-mono text-[10px] text-text-secondary">
                  <span>progress</span>
                  <span className="text-text-primary">
                    {activeBadge.earned ? 100 : activePct}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-background-secondary">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-300",
                      activeBadge.earned
                        ? "bg-success"
                        : "bg-gradient-to-r from-accent-secondary to-accent-primary"
                    )}
                    style={{
                      width: `${activeBadge.earned ? 100 : activePct}%`,
                    }}
                  />
                </div>
              </div>

              <Link
                href={activeBadge.actionHref}
                className="inline-flex items-center gap-1 rounded-lg border border-accent-secondary/40 bg-accent-secondary/10 px-3 py-1.5 text-xs font-medium text-accent-secondary transition-all duration-200 hover:border-accent-secondary hover:bg-accent-secondary/20"
              >
                {activeBadge.actionLabel}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
