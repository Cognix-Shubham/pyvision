import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Code2, Lock } from "lucide-react";
import { LessonTemplate } from "@/components/lesson";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { PYTHON_CURRICULUM_MODULES } from "@/content/curriculum";
import {
  ALL_LESSONS,
  getAdjacentLessons,
  getLessonBySlug,
} from "@/content/lessons";

export function generateStaticParams() {
  return ALL_LESSONS.map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);
  if (lesson) {
    return {
      title: `${lesson.lessonNumber} ${lesson.title}`,
      description: lesson.explanation.whatItMeans,
    };
  }
  return {
    title: "Python Lesson",
  };
}

export default async function LessonDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);

  if (lesson) {
    const { prevLesson, nextLesson } = getAdjacentLessons(slug);
    return (
      <LessonTemplate
        lesson={lesson}
        prevLesson={prevLesson}
        nextLesson={nextLesson}
      />
    );
  }

  // Check if slug belongs to an upcoming module in curriculum metadata
  const plannedModule = PYTHON_CURRICULUM_MODULES.find((mod) =>
    mod.lessons.some((item) => item.slug === slug)
  );
  const plannedLesson = plannedModule?.lessons.find((item) => item.slug === slug);

  if (!plannedModule || !plannedLesson) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl py-8">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="warning">
          <Lock className="h-3 w-3" aria-hidden="true" />
          {plannedModule.status === "coming-soon"
            ? "Coming Soon"
            : "Locked · Upcoming Module"}
        </Badge>
        <Badge variant="outline">
          Module {plannedModule.id}: {plannedModule.title}
        </Badge>
      </div>

      <h1 className="mt-4 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
        {plannedLesson.title}
      </h1>
      <p className="mt-2 text-sm text-text-secondary sm:text-base">
        {plannedLesson.hinglishSummary}
      </p>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Lesson Not Unlocked Yet</CardTitle>
          <CardDescription>
            {plannedModule.status === "coming-soon"
              ? "This module is marked Coming Soon on the extended roadmap."
              : "This lesson will be unlocked in a future update."}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Link href="/learn/python" className={buttonVariants("primary", "sm")}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Python Roadmap
          </Link>
          <Link href="/playground" className={buttonVariants("outline", "sm")}>
            <Code2 className="h-4 w-4" aria-hidden="true" />
            Open Playground
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
