"use client";

import * as React from "react";
import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import type { LessonQuizQuestion } from "@/content/lessons/types";
import { cn } from "@/lib/utils";

export interface LessonQuizProps {
  questions: LessonQuizQuestion[];
  savedScore?: number | null;
  savedTotal?: number | null;
  isPersisting?: boolean;
  onQuizCompleted?: (score: number, total: number) => void;
}

export function LessonQuiz({
  questions,
  savedScore = null,
  savedTotal = null,
  isPersisting = false,
  onQuizCompleted,
}: LessonQuizProps) {
  const [selectedAnswers, setSelectedAnswers] = React.useState<
    Record<string, number>
  >({});
  const lastSubmittedRef = React.useRef<string | null>(null);

  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = questions.reduce((sum, q) => {
    return selectedAnswers[q.id] === q.correctIndex ? sum + 1 : sum;
  }, 0);

  const handleSelect = (questionId: string, optionIndex: number) => {
    setSelectedAnswers((prev) => {
      const next = {
        ...prev,
        [questionId]: optionIndex,
      };
      if (
        onQuizCompleted &&
        questions.length > 0 &&
        Object.keys(next).length === questions.length
      ) {
        const nextScore = questions.reduce(
          (sum, q) => (next[q.id] === q.correctIndex ? sum + 1 : sum),
          0
        );
        const signature = `${nextScore}/${questions.length}`;
        if (lastSubmittedRef.current !== signature) {
          lastSubmittedRef.current = signature;
          queueMicrotask(() => {
            onQuizCompleted(nextScore, questions.length);
          });
        }
      }
      return next;
    });
  };

  const handleReset = () => {
    setSelectedAnswers({});
    lastSubmittedRef.current = null;
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 text-xs text-text-secondary">
          <Badge variant={answeredCount === questions.length ? "success" : "primary"}>
            Answered {answeredCount}/{questions.length}
          </Badge>
          {answeredCount > 0 ? (
            <span>
              Score: <strong className="text-text-primary">{correctCount}</strong> /{" "}
              {questions.length}
            </span>
          ) : null}
          {savedScore !== null && savedTotal !== null ? (
            <Badge variant="outline">
              Saved Best: {savedScore}/{savedTotal}
            </Badge>
          ) : null}
          {isPersisting ? (
            <span className="text-xs text-accent-secondary">Saving quiz...</span>
          ) : null}
        </div>
        {answeredCount > 0 ? (
          <Button variant="ghost" size="sm" onClick={handleReset}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Quiz
          </Button>
        ) : null}
      </div>

      {questions.map((question, qIndex) => {
        const chosen = selectedAnswers[question.id];
        const isAnswered = chosen !== undefined;
        const isCorrect = chosen === question.correctIndex;

        return (
          <Card key={question.id}>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">
                <span className="mr-2 font-mono text-xs text-accent-secondary">
                  Q{qIndex + 1}.
                </span>
                {question.question}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5">
              <div className="grid gap-2">
                {question.options.map((option, optIdx) => {
                  const isThisChosen = chosen === optIdx;
                  const isThisCorrect = optIdx === question.correctIndex;

                  let optionStyle =
                    "border-border bg-background-secondary/70 hover:border-border-strong text-text-primary";
                  if (isAnswered) {
                    if (isThisCorrect) {
                      optionStyle =
                        "border-success/60 bg-success/10 text-text-primary";
                    } else if (isThisChosen) {
                      optionStyle =
                        "border-error/60 bg-error/10 text-text-primary";
                    } else {
                      optionStyle =
                        "border-border bg-background-secondary/40 text-text-secondary";
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleSelect(question.id, optIdx)}
                      className={cn(
                        "flex items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors cursor-pointer",
                        optionStyle
                      )}
                    >
                      <span>{option}</span>
                      {isAnswered && isThisCorrect ? (
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-success"
                          aria-hidden="true"
                        />
                      ) : null}
                      {isAnswered && isThisChosen && !isThisCorrect ? (
                        <XCircle
                          className="h-4 w-4 shrink-0 text-error"
                          aria-hidden="true"
                        />
                      ) : null}
                    </button>
                  );
                })}
              </div>

              {isAnswered ? (
                <div
                  className={cn(
                    "rounded-lg border p-3 text-xs leading-relaxed",
                    isCorrect
                      ? "border-success/40 bg-success/10 text-text-primary"
                      : "border-warning/40 bg-warning/10 text-text-primary"
                  )}
                >
                  <p className="font-semibold">
                    {isCorrect ? "Correct answer!" : "Not quite — see explanation:"}
                  </p>
                  <p className="mt-1 text-text-secondary">{question.explanation}</p>
                </div>
              ) : null}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
