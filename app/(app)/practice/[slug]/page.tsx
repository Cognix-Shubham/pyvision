import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PracticeProblemClient } from "@/components/practice";
import {
  ALL_PRACTICE_QUESTIONS,
  getPracticeQuestionBySlug,
  getQuestionNumberMeta,
} from "@/content/questions";

export function generateStaticParams() {
  return ALL_PRACTICE_QUESTIONS.map((q) => ({ slug: q.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const question = getPracticeQuestionBySlug(slug);
  if (!question) {
    return { title: "Practice Problem" };
  }
  return {
    title: `${question.title} — Practice`,
    description: question.shortDescription,
  };
}

export default async function PracticeProblemPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const question = getPracticeQuestionBySlug(slug);

  if (!question) {
    notFound();
  }

  const numberMeta = getQuestionNumberMeta(slug);

  return <PracticeProblemClient question={question} numberMeta={numberMeta} />;
}
