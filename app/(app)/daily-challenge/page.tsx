import { DailyChallengeView } from "@/components/practice/DailyChallengeView";
import { ALL_PRACTICE_QUESTIONS } from "@/content/questions";
import { getServerSolvedQuestionSlugs } from "@/lib/progress/server";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Daily Python Challenge",
  description:
    "Solve today's featured Python coding or debug challenge to keep your problem-solving streak going.",
};

function getDayNumberUtc(date: Date): number {
  return Math.floor(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) /
      86_400_000
  );
}

function formatUtcDateLabel(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default async function DailyChallengePage() {
  const solvedSlugs = new Set(await getServerSolvedQuestionSlugs());
  const now = new Date();
  const dayNumber = getDayNumberUtc(now);
  const total = ALL_PRACTICE_QUESTIONS.length;

  const todayIndex = ((dayNumber * 7) % total + total) % total;
  const todayQuestion = ALL_PRACTICE_QUESTIONS[todayIndex];

  const upcomingQueue = [1, 2, 3, 4].map((offset) => {
    const futureDate = new Date(now.getTime() + offset * 86_400_000);
    const futureDay = dayNumber + offset;
    const idx = ((futureDay * 7) % total + total) % total;
    const question = ALL_PRACTICE_QUESTIONS[idx];

    return {
      offsetLabel: offset === 1 ? "Tomorrow" : `+${offset} Days`,
      dateLabel: formatUtcDateLabel(futureDate),
      question,
      isSolved: solvedSlugs.has(question.slug),
    };
  });

  return (
    <DailyChallengeView
      todayDateLabel={formatUtcDateLabel(now)}
      todayQuestion={todayQuestion}
      isTodaySolved={solvedSlugs.has(todayQuestion.slug)}
      upcomingQueue={upcomingQueue}
      totalSolvedCount={solvedSlugs.size}
      totalQuestionsCount={total}
    />
  );
}
