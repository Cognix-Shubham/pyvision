"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Award,
  BarChart3,
  BookOpen,
  Bot,
  ChevronRight,
  Code,
  Eye,
  Flame,
  FolderKanban,
  GitBranch,
  Home,
  LayoutDashboard,
  LogIn,
  LogOut,
  type LucideIcon,
  NotebookPen,
  PanelLeftClose,
  PanelLeftOpen,
  Play,
  Search,
  Settings,
  TerminalSquare,
  User,
  X,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { useAuth } from "@/lib/supabase";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

export interface SidebarCounts {
  lessonsCount: number;
  modulesCount: number;
  questionsCount: number;
  projectsCount: number;
}

type NavTone = "violet" | "blue" | "emerald" | "amber";

interface NavItem {
  href: string;
  label: string;
  hint: string;
  tone: NavTone;
  badgeKey?: keyof SidebarCounts | "repl" | "ai" | "daily";
  icon: LucideIcon;
}

const TONE_STYLES: Record<
  NavTone,
  {
    activeRow: string;
    activeRail: string;
    activeIcon: string;
    hoverIcon: string;
    activeBadge: string;
    hoverBadge: string;
    glow: string;
  }
> = {
  violet: {
    activeRow:
      "border-accent-primary/45 bg-gradient-to-r from-accent-primary/18 via-accent-primary/8 to-card/70 text-text-primary shadow-[0_8px_22px_-12px_rgba(139,92,246,0.55)]",
    activeRail:
      "from-accent-primary to-accent-secondary shadow-[0_0_12px_rgba(139,92,246,0.85)]",
    activeIcon:
      "border-accent-primary/50 bg-accent-primary/20 text-accent-primary shadow-[0_0_12px_-3px_rgba(139,92,246,0.65)]",
    hoverIcon:
      "group-hover/nav:border-accent-primary/45 group-hover/nav:bg-accent-primary/15 group-hover/nav:text-accent-primary",
    activeBadge:
      "border-accent-primary/45 bg-accent-primary/15 text-accent-primary",
    hoverBadge:
      "group-hover/nav:border-accent-primary/40 group-hover/nav:text-accent-primary",
    glow: "bg-accent-primary/20",
  },
  blue: {
    activeRow:
      "border-accent-secondary/45 bg-gradient-to-r from-accent-secondary/18 via-accent-secondary/8 to-card/70 text-text-primary shadow-[0_8px_22px_-12px_rgba(59,130,246,0.55)]",
    activeRail:
      "from-accent-secondary to-accent-primary shadow-[0_0_12px_rgba(59,130,246,0.85)]",
    activeIcon:
      "border-accent-secondary/50 bg-accent-secondary/20 text-accent-secondary shadow-[0_0_12px_-3px_rgba(59,130,246,0.65)]",
    hoverIcon:
      "group-hover/nav:border-accent-secondary/45 group-hover/nav:bg-accent-secondary/15 group-hover/nav:text-accent-secondary",
    activeBadge:
      "border-accent-secondary/45 bg-accent-secondary/15 text-accent-secondary",
    hoverBadge:
      "group-hover/nav:border-accent-secondary/40 group-hover/nav:text-accent-secondary",
    glow: "bg-accent-secondary/20",
  },
  emerald: {
    activeRow:
      "border-success/45 bg-gradient-to-r from-success/16 via-success/6 to-card/70 text-text-primary shadow-[0_8px_22px_-12px_rgba(34,197,94,0.45)]",
    activeRail:
      "from-success to-accent-secondary shadow-[0_0_12px_rgba(34,197,94,0.8)]",
    activeIcon:
      "border-success/50 bg-success/20 text-success shadow-[0_0_12px_-3px_rgba(34,197,94,0.6)]",
    hoverIcon:
      "group-hover/nav:border-success/45 group-hover/nav:bg-success/15 group-hover/nav:text-success",
    activeBadge: "border-success/45 bg-success/15 text-success",
    hoverBadge: "group-hover/nav:border-success/40 group-hover/nav:text-success",
    glow: "bg-success/18",
  },
  amber: {
    activeRow:
      "border-warning/45 bg-gradient-to-r from-warning/16 via-warning/6 to-card/70 text-text-primary shadow-[0_8px_22px_-12px_rgba(245,158,11,0.45)]",
    activeRail:
      "from-warning to-accent-primary shadow-[0_0_12px_rgba(245,158,11,0.8)]",
    activeIcon:
      "border-warning/50 bg-warning/20 text-warning shadow-[0_0_12px_-3px_rgba(245,158,11,0.6)]",
    hoverIcon:
      "group-hover/nav:border-warning/45 group-hover/nav:bg-warning/15 group-hover/nav:text-warning",
    activeBadge: "border-warning/45 bg-warning/15 text-warning",
    hoverBadge: "group-hover/nav:border-warning/40 group-hover/nav:text-warning",
    glow: "bg-warning/18",
  },
};

const LEARNING_ITEMS: NavItem[] = [
  {
    href: "/learn/python",
    label: "Learn Python",
    hint: "Visual lessons",
    tone: "violet",
    badgeKey: "lessonsCount",
    icon: BookOpen,
  },
  {
    href: "/roadmap",
    label: "Roadmap",
    hint: "17 modules",
    tone: "blue",
    badgeKey: "modulesCount",
    icon: GitBranch,
  },
  {
    href: "/playground",
    label: "Playground",
    hint: "Run Python",
    tone: "emerald",
    badgeKey: "repl",
    icon: TerminalSquare,
  },
  {
    href: "/practice",
    label: "Practice",
    hint: "Solve & debug",
    tone: "violet",
    badgeKey: "questionsCount",
    icon: Code,
  },
  {
    href: "/projects",
    label: "Projects",
    hint: "Mini apps",
    tone: "amber",
    badgeKey: "projectsCount",
    icon: FolderKanban,
  },
  {
    href: "/ai-tutor",
    label: "AI Tutor",
    hint: "Code helper",
    tone: "blue",
    badgeKey: "ai",
    icon: Bot,
  },
];

const STUDENT_ITEMS: NavItem[] = [
  {
    href: "/dashboard",
    label: "Dashboard",
    hint: "Overview",
    tone: "violet",
    icon: LayoutDashboard,
  },
  {
    href: "/daily-challenge",
    label: "Daily Challenge",
    hint: "Streak quest",
    tone: "amber",
    badgeKey: "daily",
    icon: Flame,
  },
  {
    href: "/analytics",
    label: "Analytics",
    hint: "Skill stats",
    tone: "blue",
    icon: BarChart3,
  },
  {
    href: "/notes",
    label: "My Notes",
    hint: "Saved notes",
    tone: "emerald",
    icon: NotebookPen,
  },
  {
    href: "/achievements",
    label: "Achievements",
    hint: "XP & badges",
    tone: "amber",
    icon: Award,
  },
  {
    href: "/profile",
    label: "Profile",
    hint: "Account",
    tone: "blue",
    icon: User,
  },
  {
    href: "/settings",
    label: "Settings",
    hint: "Preferences",
    tone: "violet",
    icon: Settings,
  },
];

function getBadgeText(
  counts: SidebarCounts,
  key?: NavItem["badgeKey"]
): string | null {
  if (!key) return null;
  if (key === "repl") return "Live";
  if (key === "ai") return "AI";
  if (key === "daily") return "1/d";
  if (key === "modulesCount") return `${counts.modulesCount}m`;
  return String(counts[key]);
}

export function Sidebar({
  counts = {
    lessonsCount: 47,
    modulesCount: 17,
    questionsCount: 272,
    projectsCount: 9,
  },
}: {
  counts?: SidebarCounts;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();
  const { user, profile, signOut, isDemoMode } = useAuth();
  const [isCollapsed, setIsCollapsed] = React.useState(false);
  const [navFilter, setNavFilter] = React.useState("");
  const searchInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "/" || isCollapsed) return;
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        target?.isContentEditable
      ) {
        return;
      }
      event.preventDefault();
      searchInputRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isCollapsed]);

  const handleLogout = async () => {
    await signOut();
    toast({ title: "Logged out successfully", variant: "info" });
    router.refresh();
  };

  const filterLower = navFilter.trim().toLowerCase();
  const matchesFilter = React.useCallback(
    (item: NavItem) => {
      if (!filterLower || isCollapsed) return true;
      return (
        item.label.toLowerCase().includes(filterLower) ||
        item.hint.toLowerCase().includes(filterLower)
      );
    },
    [filterLower, isCollapsed]
  );

  const visibleLearningItems = React.useMemo(
    () => LEARNING_ITEMS.filter(matchesFilter),
    [matchesFilter]
  );
  const visibleStudentItems = React.useMemo(
    () => STUDENT_ITEMS.filter(matchesFilter),
    [matchesFilter]
  );

  const renderLink = (item: NavItem) => {
    const Icon = item.icon;
    const tone = TONE_STYLES[item.tone];
    const isActive =
      pathname === item.href || pathname.startsWith(`${item.href}/`);
    const badgeText = getBadgeText(counts, item.badgeKey);

    return (
      <Link
        key={item.href}
        href={item.href}
        title={isCollapsed ? item.label : undefined}
        className={cn(
          "group/nav relative flex items-center overflow-hidden rounded-xl border transition-all duration-200 ease-out",
          isCollapsed
            ? "justify-center px-2 py-2.5"
            : "justify-between gap-2.5 px-2.5 py-2",
          isActive
            ? tone.activeRow
            : "border-transparent text-text-secondary hover:translate-x-0.5 hover:border-border-strong/80 hover:bg-card/85 hover:text-text-primary hover:shadow-xs"
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-y-1.5 left-0 w-[3px] rounded-r-full bg-gradient-to-b transition-transform duration-200 ease-out",
            tone.activeRail,
            isActive
              ? "scale-y-100"
              : "scale-y-0 opacity-75 group-hover/nav:scale-y-75"
          )}
        />

        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute -right-5 -top-5 h-12 w-12 rounded-full blur-xl opacity-0 transition-opacity duration-300 group-hover/nav:opacity-75",
            tone.glow
          )}
        />

        <div className="relative flex min-w-0 items-center gap-2.5">
          <span
            className={cn(
              "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-all duration-200",
              isActive
                ? tone.activeIcon
                : cn(
                    "border-border/80 bg-card/80 text-text-secondary group-hover/nav:scale-105",
                    tone.hoverIcon
                  )
            )}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          </span>

          {!isCollapsed ? (
            <span className="block truncate text-[13px] font-medium leading-tight">
              {item.label}
            </span>
          ) : null}
        </div>

        {!isCollapsed ? (
          <div className="relative flex shrink-0 items-center gap-1.5">
            {badgeText ? (
              <span
                className={cn(
                  "rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-semibold leading-none transition-colors",
                  isActive
                    ? tone.activeBadge
                    : cn(
                        "border-border bg-background/70 text-text-secondary",
                        tone.hoverBadge
                      )
                )}
              >
                {badgeText}
              </span>
            ) : null}
            <ChevronRight
              className={cn(
                "h-3.5 w-3.5 transition-all duration-200",
                isActive
                  ? "text-text-primary opacity-90"
                  : "-translate-x-1 text-text-secondary/70 opacity-0 group-hover/nav:translate-x-0 group-hover/nav:text-text-primary group-hover/nav:opacity-100"
              )}
              aria-hidden="true"
            />
          </div>
        ) : null}
      </Link>
    );
  };

  const displayName =
    profile?.full_name ||
    (user?.user_metadata?.full_name as string | undefined) ||
    user?.email?.split("@")[0] ||
    null;

  const userInitials = displayName
    ? displayName
        .split(/[\s._-]+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? "")
        .join("")
    : "PY";

  return (
    <aside
      aria-label="Learning workspace navigation"
      className={cn(
        "relative hidden shrink-0 flex-col overflow-hidden border-r border-border bg-background-secondary/92 backdrop-blur-xl transition-all duration-300 ease-out md:sticky md:top-0 md:flex md:h-screen",
        isCollapsed ? "w-[74px]" : "w-[276px]"
      )}
    >
      {/* Top website-matched gradient hairline */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-0.5 bg-gradient-to-r from-accent-secondary via-accent-primary to-success"
      />

      {/* Subtle website dot-grid & soft ambient spotlights */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--border-strong)_1px,transparent_1px)] [background-size:20px_20px] opacity-25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -top-16 h-56 w-56 rounded-full bg-accent-primary/14 blur-3xl"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-16 h-52 w-52 rounded-full bg-accent-secondary/12 blur-3xl"
      />

      {/* Top PyVision Brand Header */}
      <div
        className={cn(
          "relative flex shrink-0 items-center border-b border-border/80 bg-background/55 backdrop-blur-md",
          isCollapsed ? "h-16 justify-center px-2" : "h-[72px] justify-between px-4"
        )}
      >
        {!isCollapsed ? (
          <Logo subtitle="Visual Python Learning" />
        ) : (
          <Link
            href="/"
            title="PyVision — Home"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent-primary to-accent-secondary text-white shadow-[0_6px_18px_-4px_rgba(139,92,246,0.55)] ring-1 ring-white/15 transition-transform hover:scale-105"
          >
            <Eye className="h-4.5 w-4.5" aria-hidden="true" />
          </Link>
        )}

        {!isCollapsed ? (
          <button
            type="button"
            onClick={() => setIsCollapsed(true)}
            aria-label="Collapse sidebar"
            title="Collapse sidebar"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-card/85 text-text-secondary transition-all duration-200 hover:border-accent-primary/50 hover:bg-accent-primary/12 hover:text-accent-primary cursor-pointer"
          >
            <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      {/* Expand Button when collapsed */}
      {isCollapsed ? (
        <div className="relative flex justify-center border-b border-border/70 py-2">
          <button
            type="button"
            onClick={() => setIsCollapsed(false)}
            aria-label="Expand sidebar"
            title="Expand sidebar"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card/85 text-text-secondary transition-all duration-200 hover:border-accent-primary/50 hover:bg-accent-primary/12 hover:text-accent-primary cursor-pointer"
          >
            <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : null}

      {/* Visual Python Studio Card & Quick Jump */}
      {!isCollapsed ? (
        <div className="relative space-y-2.5 border-b border-border/70 bg-background/35 px-3.5 py-3">
          <Link
            href="/playground"
            className="group/studio relative flex items-center justify-between gap-2 overflow-hidden rounded-xl border border-border-strong/75 bg-card/85 p-2.5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-primary/50 hover:shadow-[0_10px_24px_-12px_rgba(139,92,246,0.45)]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-accent-primary/10 via-accent-secondary/5 to-transparent opacity-80 transition-opacity group-hover/studio:opacity-100"
            />
            <div className="relative flex min-w-0 items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent-secondary/35 bg-accent-secondary/15 text-accent-secondary transition-transform duration-200 group-hover/studio:scale-105">
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="block truncate text-xs font-semibold text-text-primary">
                  Visual Python Lab
                </span>
                <span className="block truncate text-[11px] text-text-secondary">
                  Run &amp; trace live code
                </span>
              </div>
            </div>
            <span className="relative inline-flex shrink-0 items-center gap-1.5 rounded-full border border-success/40 bg-success/12 px-2 py-0.5 text-[10px] font-semibold text-success">
              <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
              Live
            </span>
          </Link>

          <div className="relative flex items-center">
            <Search
              className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-text-secondary/75"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="text"
              value={navFilter}
              onChange={(e) => setNavFilter(e.target.value)}
              placeholder="Quick jump..."
              aria-label="Filter navigation items"
              className="h-8 w-full rounded-lg border border-border bg-card/75 pl-8 pr-8 text-xs text-text-primary placeholder:text-text-secondary/65 transition-colors focus:border-accent-primary/60 focus:bg-card focus:outline-none"
            />
            {navFilter ? (
              <button
                type="button"
                onClick={() => setNavFilter("")}
                aria-label="Clear filter"
                className="absolute right-2 rounded p-0.5 text-text-secondary hover:bg-background-secondary hover:text-text-primary cursor-pointer"
              >
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            ) : (
              <kbd
                aria-hidden="true"
                className="pointer-events-none absolute right-2 rounded border border-border bg-background/80 px-1.5 py-0.5 font-mono text-[9px] text-text-secondary/75"
              >
                /
              </kbd>
            )}
          </div>
        </div>
      ) : null}

      {/* Scrollable Navigation Sections */}
      <div className="relative flex flex-1 flex-col justify-between overflow-y-auto px-3 py-4 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border-strong/50 hover:[&::-webkit-scrollbar-thumb]:bg-accent-primary/45">
        <div className="space-y-5">
          {visibleLearningItems.length > 0 ? (
            <div>
              {!isCollapsed ? (
                <div className="mb-2 flex items-center justify-between px-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                    Learn &amp; Build
                  </p>
                  <span className="rounded-full border border-border bg-card/80 px-1.5 py-0.5 font-mono text-[9px] text-text-secondary">
                    {visibleLearningItems.length}
                  </span>
                </div>
              ) : (
                <div className="mx-auto mb-2 h-px w-6 bg-border" />
              )}
              <nav aria-label="Learning sections" className="space-y-1">
                {visibleLearningItems.map(renderLink)}
              </nav>
            </div>
          ) : null}

          {visibleStudentItems.length > 0 ? (
            <div>
              {!isCollapsed ? (
                <div className="mb-2 flex items-center justify-between px-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                    My Progress
                  </p>
                  <span className="rounded-full border border-border bg-card/80 px-1.5 py-0.5 font-mono text-[9px] text-text-secondary">
                    {visibleStudentItems.length}
                  </span>
                </div>
              ) : (
                <div className="mx-auto mb-2 h-px w-6 bg-border" />
              )}
              <nav aria-label="Student sections" className="space-y-1">
                {visibleStudentItems.map(renderLink)}
              </nav>
            </div>
          ) : null}

          {!isCollapsed &&
          visibleLearningItems.length === 0 &&
          visibleStudentItems.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border-strong bg-card/55 px-3 py-4 text-center">
              <p className="text-xs text-text-secondary">
                No match for &quot;{navFilter}&quot;
              </p>
              <button
                type="button"
                onClick={() => setNavFilter("")}
                className="mt-1.5 text-xs font-medium text-accent-primary hover:underline cursor-pointer"
              >
                Reset filter
              </button>
            </div>
          ) : null}
        </div>

        {/* Bottom Controls & Profile Dock */}
        <div className="mt-6 space-y-2.5 border-t border-border/80 pt-3.5">
          {!isCollapsed ? (
            <ThemeToggle
              showLabel
              className="w-full justify-between rounded-xl bg-card/85 px-3"
            />
          ) : (
            <div className="flex justify-center">
              <ThemeToggle />
            </div>
          )}

          {!isDemoMode && user ? (
            <div
              className={cn(
                "rounded-xl border border-border-strong/75 bg-card/85 shadow-xs transition-colors hover:border-accent-primary/40",
                isCollapsed ? "p-1.5" : "p-2.5"
              )}
            >
              {isCollapsed ? (
                <div className="flex flex-col items-center gap-2">
                  <Link
                    href="/profile"
                    title={displayName ?? "Profile"}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent-primary to-accent-secondary font-mono text-xs font-bold text-white shadow-xs"
                  >
                    {userInitials}
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    title="Logout"
                    aria-label="Logout"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-text-secondary transition-colors hover:border-error/45 hover:bg-error/10 hover:text-error cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <>
                  <Link
                    href="/profile"
                    className="group/prof flex items-center gap-2.5 rounded-lg p-1 transition-colors hover:bg-background-secondary/75"
                  >
                    <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-accent-primary to-accent-secondary font-mono text-xs font-bold text-white shadow-[0_6px_14px_-4px_rgba(139,92,246,0.6)]">
                      {userInitials}
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-card bg-success"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-text-primary group-hover/prof:text-accent-primary">
                        {displayName}
                      </p>
                      <p className="truncate text-[11px] text-text-secondary">
                        {user.email}
                      </p>
                    </div>
                  </Link>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleLogout}
                    className="mt-2 h-8 w-full justify-start px-2 text-xs text-text-secondary hover:bg-error/10 hover:text-error"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    Sign out
                  </Button>
                </>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              title={isCollapsed ? "Login / Sign Up" : undefined}
              className={cn(
                "group/auth flex items-center gap-2 rounded-xl border border-accent-primary/40 bg-gradient-to-r from-accent-primary/16 via-accent-primary/10 to-accent-secondary/12 text-xs font-medium text-text-primary transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-primary/70 hover:shadow-[0_10px_24px_-10px_rgba(139,92,246,0.55)]",
                isCollapsed ? "justify-center p-2.5" : "justify-between px-3 py-2.5"
              )}
            >
              <span className="flex items-center gap-2">
                <LogIn
                  className="h-3.5 w-3.5 shrink-0 text-accent-primary"
                  aria-hidden="true"
                />
                {!isCollapsed ? (
                  <span>{isDemoMode ? "Demo · Login" : "Login / Sign Up"}</span>
                ) : null}
              </span>
              {!isCollapsed ? (
                <ChevronRight
                  className="h-3.5 w-3.5 text-accent-primary transition-transform group-hover/auth:translate-x-0.5"
                  aria-hidden="true"
                />
              ) : null}
            </Link>
          )}

          <Link
            href="/"
            title={isCollapsed ? "Back to Home" : undefined}
            className={cn(
              "group/home flex items-center gap-2.5 rounded-xl border border-transparent text-xs font-medium text-text-secondary transition-all duration-200 hover:border-border-strong hover:bg-card/85 hover:text-text-primary",
              isCollapsed ? "justify-center p-2.5" : "justify-between px-3 py-2"
            )}
          >
            <span className="flex items-center gap-2.5">
              <Home
                className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover/home:-translate-x-0.5 group-hover/home:text-accent-primary"
                aria-hidden="true"
              />
              {!isCollapsed ? <span>Back to Home</span> : null}
            </span>
          </Link>
        </div>
      </div>
    </aside>
  );
}
