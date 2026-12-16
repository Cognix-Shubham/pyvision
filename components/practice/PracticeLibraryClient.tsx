"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Bug, CheckCircle2, Code2, Filter, Search } from "lucide-react";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import type {
  PracticeDifficulty,
  PracticeQuestion,
  PracticeQuestionType,
  PracticeTopic,
} from "@/lib/evaluator";
import { cn } from "@/lib/utils";

export interface PracticeLibraryClientProps {
  questions: PracticeQuestion[];
  allTopics: PracticeTopic[];
  populatedTopics: PracticeTopic[];
  topicCounts: Record<PracticeTopic, number>;
  solvedSlugs?: string[];
  initialModule?: number | "All";
  initialType?: "All" | PracticeQuestionType;
}

const DIFFICULTIES: Array<"All" | PracticeDifficulty> = [
  "All",
  "Easy",
  "Medium",
  "Hard",
];

const FILTER_PILL_BASE =
  "rounded-lg border px-2.5 py-1 text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 cursor-pointer";

const DIFFICULTY_BADGE: Record<PracticeDifficulty, BadgeVariant> = {
  Easy: "success",
  Medium: "warning",
  Hard: "error",
};

export function PracticeLibraryClient({
  questions,
  allTopics,
  populatedTopics,
  topicCounts,
  solvedSlugs = [],
  initialModule = "All",
  initialType = "All",
}: PracticeLibraryClientProps) {
  const solvedSet = React.useMemo(() => new Set(solvedSlugs), [solvedSlugs]);
  const [selectedTopic, setSelectedTopic] = React.useState<"All" | PracticeTopic>(
    "All"
  );
  const [selectedDifficulty, setSelectedDifficulty] = React.useState<
    "All" | PracticeDifficulty
  >("All");
  const [selectedModule, setSelectedModule] = React.useState<"All" | number>(
    initialModule
  );
  const [selectedType, setSelectedType] = React.useState<
    "All" | PracticeQuestionType
  >(initialType);
  const [searchQuery, setSearchQuery] = React.useState("");

  const emptyTopics = React.useMemo(
    () => allTopics.filter((topic) => topicCounts[topic] === 0),
    [allTopics, topicCounts]
  );

  const debugTotalCount = React.useMemo(
    () => questions.filter((q) => q.questionType === "debug").length,
    [questions]
  );
  const codingTotalCount = questions.length - debugTotalCount;

  const moduleQuestionNumbers = React.useMemo(() => {
    const map = new Map<string, string>();
    const counters: Record<string, number> = {};
    for (const q of questions) {
      const key = typeof q.moduleId === "number" ? String(q.moduleId) : "other";
      const next = (counters[key] ?? 0) + 1;
      counters[key] = next;
      map.set(q.slug, String(next).padStart(2, "0"));
    }
    return map;
  }, [questions]);

  const moduleCounts = React.useMemo(() => {
    const counts: Record<number, number> = {};
    for (const q of questions) {
      if (typeof q.moduleId === "number") {
        counts[q.moduleId] = (counts[q.moduleId] ?? 0) + 1;
      }
    }
    return counts;
  }, [questions]);

  const moduleOptions = React.useMemo<Array<"All" | number>>(() => {
    const ids = Object.keys(moduleCounts)
      .map(Number)
      .sort((a, b) => a - b);
    return ["All", ...ids];
  }, [moduleCounts]);

  const filteredQuestions = React.useMemo(() => {
    const qLower = searchQuery.trim().toLowerCase();
    return questions.filter((item) => {
      if (selectedTopic !== "All" && item.topic !== selectedTopic) {
        return false;
      }
      if (
        selectedDifficulty !== "All" &&
        item.difficulty !== selectedDifficulty
      ) {
        return false;
      }
      if (selectedModule !== "All" && item.moduleId !== selectedModule) {
        return false;
      }
      if (selectedType !== "All") {
        const itemType = item.questionType ?? "coding";
        if (itemType !== selectedType) return false;
      }
      if (qLower) {
        return (
          item.title.toLowerCase().includes(qLower) ||
          item.shortDescription.toLowerCase().includes(qLower) ||
          item.topic.toLowerCase().includes(qLower)
        );
      }
      return true;
    });
  }, [
    questions,
    selectedTopic,
    selectedDifficulty,
    selectedModule,
    selectedType,
    searchQuery,
  ]);

  const handleResetFilters = () => {
    setSelectedTopic("All");
    setSelectedDifficulty("All");
    setSelectedModule("All");
    setSelectedType("All");
    setSearchQuery("");
  };

  return (
    <div className="space-y-6">
      {/* Filter Controls */}
      <Card>
        <CardContent className="space-y-4 p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-sm">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Search practice questions"
                placeholder="Search problems by title or topic..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-9 w-full rounded-lg border border-border-strong bg-background-secondary pl-9 pr-3 text-sm text-text-primary placeholder:text-text-secondary/60"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 inline-flex items-center gap-1 text-xs font-medium text-text-secondary">
                <Filter className="h-3.5 w-3.5" aria-hidden="true" />
                Difficulty:
              </span>
              {DIFFICULTIES.map((diff) => {
                const active = selectedDifficulty === diff;
                return (
                  <button
                    key={diff}
                    type="button"
                    onClick={() => setSelectedDifficulty(diff)}
                    className={cn(
                      FILTER_PILL_BASE,
                      active
                        ? "border-accent-primary bg-accent-primary/15 text-accent-primary shadow-[0_6px_16px_-6px_rgba(139,92,246,0.45)]"
                        : "border-border bg-background-secondary text-text-secondary hover:border-accent-primary/45 hover:bg-card hover:text-text-primary"
                    )}
                  >
                    {diff}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Topic Filters: Populated topics shown prominently */}
          <div className="space-y-2 border-t border-border pt-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-medium text-text-secondary">
                Topics:
              </span>
              <button
                type="button"
                onClick={() => setSelectedTopic("All")}
                className={cn(
                  FILTER_PILL_BASE,
                  selectedTopic === "All"
                    ? "border-accent-primary bg-accent-primary/15 text-accent-primary shadow-[0_6px_16px_-6px_rgba(139,92,246,0.45)]"
                    : "border-border bg-background-secondary text-text-secondary hover:border-accent-primary/45 hover:bg-card hover:text-text-primary"
                )}
              >
                All ({questions.length})
              </button>

              {populatedTopics.map((topic) => {
                const active = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setSelectedTopic(topic)}
                    className={cn(
                      FILTER_PILL_BASE,
                      active
                        ? "border-accent-primary bg-accent-primary/15 text-accent-primary shadow-[0_6px_16px_-6px_rgba(139,92,246,0.45)]"
                        : "border-border bg-background-secondary text-text-secondary hover:border-accent-primary/45 hover:bg-card hover:text-text-primary"
                    )}
                  >
                    {topic} ({topicCounts[topic]})
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1.5 border-t border-border pt-3">
              <span className="mr-1 text-xs font-medium text-text-secondary">
                Type:
              </span>
              {(
                [
                  { value: "All", label: `All (${questions.length})` },
                  { value: "coding", label: `Coding (${codingTotalCount})` },
                  { value: "debug", label: `Debug & Fix (${debugTotalCount})` },
                ] as const
              ).map((item) => {
                const active = selectedType === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setSelectedType(item.value)}
                    className={cn(
                      FILTER_PILL_BASE,
                      active
                        ? "border-accent-primary bg-accent-primary/15 text-accent-primary shadow-[0_6px_16px_-6px_rgba(139,92,246,0.45)]"
                        : "border-border bg-background-secondary text-text-secondary hover:border-accent-primary/45 hover:bg-card hover:text-text-primary"
                    )}
                  >
                    {item.label}
                  </button>
                );
              })}

              <span className="ml-3 mr-1 text-xs font-medium text-text-secondary">
                Module:
              </span>
              {moduleOptions.map((mod) => {
                const active = selectedModule === mod;
                return (
                  <button
                    key={String(mod)}
                    type="button"
                    onClick={() => setSelectedModule(mod)}
                    className={cn(
                      FILTER_PILL_BASE,
                      active
                        ? "border-accent-secondary bg-accent-secondary/15 text-accent-secondary shadow-[0_6px_16px_-6px_rgba(59,130,246,0.45)]"
                        : "border-border bg-background-secondary text-text-secondary hover:border-accent-secondary/45 hover:bg-card hover:text-text-primary"
                    )}
                  >
                    {mod === "All"
                      ? `All Modules (${questions.length})`
                      : `Module ${mod} (${moduleCounts[mod] ?? 0})`}
                  </button>
                );
              })}
            </div>

            {emptyTopics.length > 0 ? (
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="mr-1 text-text-secondary">
                  Upcoming (no questions yet):
                </span>
                {emptyTopics.map((topic) => {
                  const active = selectedTopic === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setSelectedTopic(topic)}
                      className={cn(
                        FILTER_PILL_BASE,
                        active
                          ? "border-warning/60 bg-warning/10 text-warning"
                          : "border-border bg-background-secondary/50 text-text-secondary/80 hover:border-warning/40 hover:bg-card hover:text-text-primary"
                      )}
                    >
                      {topic} (0)
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
        </CardContent>
      </Card>

      {/* Problem Cards or Honest Empty State */}
      {filteredQuestions.length === 0 ? (
        <EmptyState
          icon={<Code2 className="h-5 w-5" aria-hidden="true" />}
          title={
            selectedTopic !== "All" && topicCounts[selectedTopic] === 0
              ? `No practice questions in "${selectedTopic}" yet`
              : "No matching practice questions"
          }
          description={
            selectedTopic !== "All" && topicCounts[selectedTopic] === 0
              ? `${selectedTopic} belongs to upcoming curriculum modules (Modules 7–11). Choose an active topic like Variables, Data Types, Operators, Conditions, or Loops to start practicing right now.`
              : "No problems matched your current filter combination. Try resetting filters or choosing another difficulty."
          }
          action={
            <Button variant="primary" size="sm" onClick={handleResetFilters}>
              Show All Active Problems
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredQuestions.map((question, idx) => {
            const isDebug = question.questionType === "debug";
            const isSolved = solvedSet.has(question.slug);
            const qNum =
              moduleQuestionNumbers.get(question.slug) ??
              String(idx + 1).padStart(2, "0");
            return (
              <Link
                key={question.slug}
                href={`/practice/${question.slug}`}
                className="group/pq block h-full"
              >
                <Card
                  className={cn(
                    "relative h-full overflow-hidden transition-all duration-300 ease-out group-hover/pq:-translate-y-1",
                    isSolved
                      ? "hover:border-success/60 hover:shadow-[0_14px_34px_-12px_rgba(34,197,94,0.38)]"
                      : isDebug
                        ? "hover:border-warning/60 hover:shadow-[0_14px_34px_-12px_rgba(245,158,11,0.38)]"
                        : "hover:border-accent-primary/60 hover:shadow-[0_14px_34px_-12px_rgba(139,92,246,0.42)]"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-300 ease-out group-hover/pq:scale-x-100",
                      isSolved
                        ? "bg-success"
                        : isDebug
                          ? "bg-gradient-to-r from-warning to-accent-primary"
                          : "bg-gradient-to-r from-accent-secondary via-accent-primary to-success"
                    )}
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full blur-2xl opacity-0 transition-opacity duration-300 group-hover/pq:opacity-70",
                      isSolved
                        ? "bg-success/35"
                        : isDebug
                          ? "bg-warning/35"
                          : "bg-accent-primary/40"
                    )}
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute bottom-2 right-4 select-none font-mono text-5xl font-bold tracking-tighter transition-all duration-300 ease-out group-hover/pq:scale-110",
                      isSolved
                        ? "text-success/12 group-hover/pq:text-success/25"
                        : isDebug
                          ? "text-warning/12 group-hover/pq:text-warning/25"
                          : "text-accent-primary/10 group-hover/pq:text-accent-primary/25"
                    )}
                  >
                    {qNum}
                  </span>
                  <CardHeader className="relative pb-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={cn(
                            "rounded-md border px-1.5 py-0.5 font-mono text-[11px] font-semibold transition-colors",
                            isSolved
                              ? "border-success/35 bg-success/10 text-success"
                              : isDebug
                                ? "border-warning/35 bg-warning/10 text-warning"
                                : "border-accent-primary/35 bg-accent-primary/10 text-accent-primary"
                          )}
                        >
                          #{qNum}
                        </span>
                        <Badge variant="secondary">{question.topic}</Badge>
                        {isDebug ? (
                          <Badge variant="warning">
                            <Bug className="h-3 w-3" aria-hidden="true" />
                            Debug
                          </Badge>
                        ) : null}
                        {question.moduleId ? (
                          <Badge variant="outline" className="text-[10px]">
                            Module {question.moduleId}
                          </Badge>
                        ) : null}
                        {isSolved ? (
                          <Badge variant="success">
                            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                            Solved
                          </Badge>
                        ) : null}
                      </div>
                      <Badge variant={DIFFICULTY_BADGE[question.difficulty]}>
                        {question.difficulty}
                      </Badge>
                    </div>
                    <CardTitle
                      className={cn(
                        "mt-2.5 flex items-center justify-between gap-2 text-base transition-colors duration-200",
                        isSolved
                          ? "group-hover/pq:text-success"
                          : isDebug
                            ? "group-hover/pq:text-warning"
                            : "group-hover/pq:text-accent-primary"
                      )}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span className="truncate">{question.title}</span>
                      </span>
                      <ArrowRight
                        className={cn(
                          "h-4 w-4 shrink-0 text-text-secondary transition-transform duration-200 group-hover/pq:translate-x-1",
                          isSolved
                            ? "group-hover/pq:text-success"
                            : isDebug
                              ? "group-hover/pq:text-warning"
                              : "group-hover/pq:text-accent-primary"
                        )}
                        aria-hidden="true"
                      />
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="relative pr-14">
                    <CardDescription className="mt-0 leading-relaxed transition-colors group-hover/pq:text-text-primary/90">
                      {question.shortDescription}
                    </CardDescription>
                    <p className="mt-3 text-xs text-text-secondary">
                      {question.testCases.length} test cases (
                      {question.testCases.filter((t) => !t.isHidden).length}{" "}
                      sample,{" "}
                      {question.testCases.filter((t) => t.isHidden).length}{" "}
                      hidden)
                    </p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
