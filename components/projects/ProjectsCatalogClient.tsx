"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Clock, Filter, FolderKanban } from "lucide-react";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import type { GuidedProject, ProjectDifficulty } from "@/content/projects";
import { cn } from "@/lib/utils";

const DIFFICULTY_BADGE: Record<ProjectDifficulty, BadgeVariant> = {
  Beginner: "success",
  Easy: "primary",
  Intermediate: "warning",
  Hard: "error",
};

const DIFFICULTY_HOVER: Record<
  ProjectDifficulty,
  {
    cardHover: string;
    topBar: string;
    orb: string;
    iconBox: string;
    titleHover: string;
    watermark: string;
  }
> = {
  Beginner: {
    cardHover:
      "hover:border-success/60 hover:shadow-[0_18px_40px_-14px_rgba(34,197,94,0.4)]",
    topBar: "bg-gradient-to-r from-success via-accent-secondary to-accent-primary",
    orb: "bg-success/35",
    iconBox:
      "border-success/30 bg-success/10 text-success group-hover/proj:border-success/60 group-hover/proj:bg-success/20",
    titleHover: "group-hover/proj:text-success",
    watermark: "text-success/10 group-hover/proj:text-success/25",
  },
  Easy: {
    cardHover:
      "hover:border-accent-primary/65 hover:shadow-[0_18px_40px_-14px_rgba(139,92,246,0.45)]",
    topBar: "bg-gradient-to-r from-accent-secondary via-accent-primary to-success",
    orb: "bg-accent-primary/40",
    iconBox:
      "border-accent-primary/30 bg-accent-primary/10 text-accent-primary group-hover/proj:border-accent-primary/60 group-hover/proj:bg-accent-primary/20",
    titleHover: "group-hover/proj:text-accent-primary",
    watermark: "text-accent-primary/10 group-hover/proj:text-accent-primary/25",
  },
  Intermediate: {
    cardHover:
      "hover:border-warning/60 hover:shadow-[0_18px_40px_-14px_rgba(245,158,11,0.38)]",
    topBar: "bg-gradient-to-r from-warning via-accent-primary to-accent-secondary",
    orb: "bg-warning/35",
    iconBox:
      "border-warning/30 bg-warning/10 text-warning group-hover/proj:border-warning/60 group-hover/proj:bg-warning/20",
    titleHover: "group-hover/proj:text-warning",
    watermark: "text-warning/10 group-hover/proj:text-warning/25",
  },
  Hard: {
    cardHover:
      "hover:border-error/65 hover:shadow-[0_18px_40px_-14px_rgba(239,68,68,0.4)]",
    topBar: "bg-gradient-to-r from-error via-warning to-accent-primary",
    orb: "bg-error/35",
    iconBox:
      "border-error/30 bg-error/10 text-error group-hover/proj:border-error/60 group-hover/proj:bg-error/20",
    titleHover: "group-hover/proj:text-error",
    watermark: "text-error/10 group-hover/proj:text-error/25",
  },
};

const FILTER_OPTIONS: Array<{
  value: "All" | ProjectDifficulty;
  label: string;
}> = [
  { value: "All", label: "All Projects" },
  { value: "Beginner", label: "Basic (Beginner)" },
  { value: "Easy", label: "Easy" },
  { value: "Intermediate", label: "Intermediate" },
  { value: "Hard", label: "Hard" },
];

export function ProjectsCatalogClient({
  projects,
}: {
  projects: GuidedProject[];
}) {
  const [selectedDifficulty, setSelectedDifficulty] = React.useState<
    "All" | ProjectDifficulty
  >("All");

  const filteredProjects = React.useMemo(() => {
    if (selectedDifficulty === "All") return projects;
    return projects.filter((p) => p.difficulty === selectedDifficulty);
  }, [projects, selectedDifficulty]);

  return (
    <div className="space-y-5">
      {/* Difficulty Filters */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-card/70 px-4 py-3">
        <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary">
          <Filter className="h-3.5 w-3.5" aria-hidden="true" />
          Difficulty:
        </span>
        {FILTER_OPTIONS.map((opt) => {
          const count =
            opt.value === "All"
              ? projects.length
              : projects.filter((p) => p.difficulty === opt.value).length;
          const active = selectedDifficulty === opt.value;

          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => setSelectedDifficulty(opt.value)}
              className={cn(
                "rounded-lg border px-3 py-1 text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 cursor-pointer",
                active
                  ? "border-accent-primary bg-accent-primary/15 text-accent-primary shadow-[0_6px_16px_-6px_rgba(139,92,246,0.45)]"
                  : "border-border bg-background-secondary text-text-secondary hover:border-accent-primary/45 hover:bg-card hover:text-text-primary"
              )}
            >
              {opt.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Project Cards */}
      <div className="grid gap-5 md:grid-cols-2">
        {filteredProjects.map((project, idx) => {
          const style = DIFFICULTY_HOVER[project.difficulty];
          const num = String(idx + 1).padStart(2, "0");

          return (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group/proj block h-full"
            >
              <Card
                className={cn(
                  "relative flex h-full flex-col justify-between overflow-hidden transition-all duration-300 ease-out group-hover/proj:-translate-y-1.5",
                  style.cardHover
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-300 ease-out group-hover/proj:scale-x-100",
                    style.topBar
                  )}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl opacity-0 transition-opacity duration-300 group-hover/proj:opacity-75",
                    style.orb
                  )}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute bottom-2 right-4 select-none font-mono text-5xl font-bold tracking-tighter transition-all duration-300 ease-out group-hover/proj:scale-110",
                    style.watermark
                  )}
                >
                  {num}
                </span>

                <CardHeader className="relative pb-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant={DIFFICULTY_BADGE[project.difficulty]}>
                      {project.difficulty === "Beginner"
                        ? "Basic · Beginner"
                        : project.difficulty}
                    </Badge>
                    <span className="inline-flex items-center gap-1 rounded-full border border-border bg-background-secondary/80 px-2.5 py-0.5 text-xs text-text-secondary transition-colors group-hover/proj:border-border-strong group-hover/proj:text-text-primary">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {project.estimatedMinutes} min · {project.steps.length} steps
                    </span>
                  </div>

                  <CardTitle
                    className={cn(
                      "mt-3.5 flex items-center justify-between gap-2 text-lg transition-colors duration-200",
                      style.titleHover
                    )}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ease-out group-hover/proj:scale-110 group-hover/proj:-rotate-6",
                          style.iconBox
                        )}
                      >
                        <FolderKanban className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>{project.title}</span>
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-background-secondary text-text-secondary transition-all duration-300 group-hover/proj:translate-x-0.5 group-hover/proj:border-border-strong group-hover/proj:bg-card group-hover/proj:text-text-primary">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </CardTitle>

                  <CardDescription className="mt-2 leading-relaxed transition-colors group-hover/proj:text-text-primary/90">
                    {project.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="relative flex flex-col gap-3 pt-0">
                  <div className="flex flex-wrap gap-1.5 pr-12">
                    {project.conceptsUsed.map((concept) => (
                      <Badge
                        key={concept}
                        variant="secondary"
                        className="text-[11px] transition-colors group-hover/proj:border-border-strong"
                      >
                        {concept}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
