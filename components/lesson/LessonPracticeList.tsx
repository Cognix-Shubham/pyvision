"use client";

import * as React from "react";
import { ChevronDown, ChevronUp, Code2, Eye, Lightbulb } from "lucide-react";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import type { LessonPracticeExercise } from "@/content/lessons/types";
import { CodeBlock } from "./CodeBlock";

export interface LessonPracticeListProps {
  exercises: LessonPracticeExercise[];
  onLoadInEditor?: (starterCode: string) => void;
}

const DIFFICULTY_VARIANT: Record<
  LessonPracticeExercise["difficulty"],
  BadgeVariant
> = {
  Easy: "success",
  Medium: "warning",
  Challenge: "primary",
};

export function LessonPracticeList({
  exercises,
  onLoadInEditor,
}: LessonPracticeListProps) {
  const [openHints, setOpenHints] = React.useState<Record<string, boolean>>({});
  const [openSolutions, setOpenSolutions] = React.useState<Record<string, boolean>>({});

  const toggleHint = (id: string) =>
    setOpenHints((prev) => ({ ...prev, [id]: !prev[id] }));

  const toggleSolution = (id: string) =>
    setOpenSolutions((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="space-y-4">
      {exercises.map((exercise, index) => {
        const showHint = Boolean(openHints[exercise.id]);
        const showSolution = Boolean(openSolutions[exercise.id]);

        return (
          <Card key={exercise.id}>
            <CardHeader className="pb-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle className="text-base">
                  <span className="mr-2 font-mono text-xs text-accent-secondary">
                    Exercise {index + 1}
                  </span>
                  {exercise.title}
                </CardTitle>
                <Badge variant={DIFFICULTY_VARIANT[exercise.difficulty]}>
                  {exercise.difficulty}
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-3">
              <p className="text-sm leading-relaxed text-text-secondary">
                {exercise.prompt}
              </p>

              <div className="rounded-lg border border-border bg-background-secondary/70 p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                  Expected Output Example
                </p>
                <pre className="mt-1 whitespace-pre-wrap font-mono text-xs text-success">
                  {exercise.expectedOutputExample}
                </pre>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {onLoadInEditor ? (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => onLoadInEditor(exercise.starterCode)}
                  >
                    <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Try in Editor
                  </Button>
                ) : null}

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => toggleHint(exercise.id)}
                >
                  <Lightbulb className="h-3.5 w-3.5 text-warning" aria-hidden="true" />
                  {showHint ? "Hide Hint" : "Show Hint"}
                  {showHint ? (
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleSolution(exercise.id)}
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  {showSolution ? "Hide Solution" : "Reveal Solution"}
                </Button>
              </div>

              {showHint ? (
                <div className="rounded-lg border border-warning/30 bg-warning/10 p-3 text-xs leading-relaxed text-text-primary">
                  <strong className="text-warning">Hint: </strong>
                  {exercise.hint}
                </div>
              ) : null}

              {showSolution ? (
                <div className="pt-1">
                  <CodeBlock
                    code={exercise.sampleSolution}
                    filename={`${exercise.id}_solution.py`}
                  />
                </div>
              ) : null}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
