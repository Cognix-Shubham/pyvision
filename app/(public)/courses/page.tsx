import Link from "next/link";
import { ArrowRight, BookOpen, Code2, Eye, Layers } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import {
  COURSES_CATALOG,
  getPythonCurriculumSummary,
} from "@/content/curriculum";

export const metadata = {
  title: "Courses",
  description:
    "Explore interactive visual programming courses on PyVision, starting with our 17-module simple-English Python track.",
};

export default function CoursesPage() {
  const pythonSummary = getPythonCurriculumSummary();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="max-w-2xl">
        <Badge variant="primary">Courses Catalog</Badge>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
          Learn Programming Through Visual Clarity
        </h1>
        <p className="mt-3 text-base leading-relaxed text-text-secondary">
          PyVision focuses on depth and clarity over filler. Start with our
          structured Python track built for absolute beginners in clear, simple
          English.
        </p>
      </div>

      {/* Main Course Card(s) */}
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {COURSES_CATALOG.map((course) => (
          <Card
            key={course.slug}
            className="flex flex-col justify-between border-border-strong lg:col-span-2"
          >
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="success">Flagship Course · v1 Active</Badge>
                <span className="font-mono text-xs text-text-secondary">
                  {course.level}
                </span>
              </div>
              <CardTitle className="mt-3 text-xl sm:text-2xl">
                {course.title}
              </CardTitle>
              <CardDescription className="text-sm">
                {course.subtitle}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-5">
              <p className="text-sm leading-relaxed text-text-secondary">
                {course.description}
              </p>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-border bg-background-secondary/80 p-3">
                  <div className="flex items-center gap-1.5 text-xs text-text-secondary">
                    <Layers className="h-3.5 w-3.5 text-accent-primary" aria-hidden="true" />
                    <span>Total Syllabus</span>
                  </div>
                  <p className="mt-1 text-base font-semibold text-text-primary">
                    {pythonSummary.totalModules} Modules
                  </p>
                  <p className="text-xs text-text-secondary">
                    {pythonSummary.totalLessons} planned lessons
                  </p>
                </div>

                <div className="rounded-lg border border-border bg-background-secondary/80 p-3">
                  <div className="flex items-center gap-1.5 text-xs text-text-secondary">
                    <BookOpen className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                    <span>Core v1 Scope</span>
                  </div>
                  <p className="mt-1 text-base font-semibold text-text-primary">
                    Modules 1–{pythonSummary.availableModulesCount}
                  </p>
                  <p className="text-xs text-text-secondary">
                    {pythonSummary.availableLessons} beginner lessons
                  </p>
                </div>

                <div className="rounded-lg border border-border bg-background-secondary/80 p-3">
                  <div className="flex items-center gap-1.5 text-xs text-text-secondary">
                    <Eye className="h-3.5 w-3.5 text-accent-secondary" aria-hidden="true" />
                    <span>Language</span>
                  </div>
                  <p className="mt-1 text-base font-semibold text-text-primary">
                    Simple English
                  </p>
                  <p className="text-xs text-text-secondary">
                    Beginner-friendly terms
                  </p>
                </div>
              </div>
            </CardContent>

            <CardFooter className="flex-wrap">
              <Link href={course.href} className={buttonVariants("primary", "md")}>
                View Full 17-Module Syllabus
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/learn/python" className={buttonVariants("outline", "md")}>
                Open Learning Workspace
              </Link>
            </CardFooter>
          </Card>
        ))}

        {/* Honest Future Tracks Card */}
        <Card className="flex flex-col justify-between bg-background-secondary/50">
          <CardHeader>
            <Badge variant="default">Future Tracks</Badge>
            <CardTitle className="mt-3 text-lg">
              Focused on Python First
            </CardTitle>
            <CardDescription className="leading-relaxed">
              Instead of publishing dozens of half-finished courses, we are
              making the visual Python curriculum rock-solid first before adding
              new language tracks.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-text-secondary">
            <div className="rounded-lg border border-border bg-card/70 p-3">
              <p className="font-medium text-text-primary">
                Want to jump straight into code?
              </p>
              <p className="mt-1 text-xs">
                Explore the Playground or Practice routes in the learning workspace.
              </p>
            </div>
          </CardContent>
          <CardFooter className="flex-wrap">
            <Link href="/playground" className={buttonVariants("outline", "sm")}>
              <Code2 className="h-4 w-4" aria-hidden="true" />
              Playground
            </Link>
            <Link href="/practice" className={buttonVariants("ghost", "sm")}>
              Practice Library
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
