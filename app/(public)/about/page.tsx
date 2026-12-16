import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Compass,
  Eye,
  GraduationCap,
  Languages,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";

export const metadata = {
  title: "About",
  description:
    "Why PyVision exists, our 6-part teaching philosophy, and how visual learning in simple English helps absolute beginners master Python.",
};

const TEACHING_PILLARS = [
  {
    number: "01",
    title: "What the code means",
    description:
      "Understand the plain meaning of every keyword and symbol without intimidating technical jargon.",
  },
  {
    number: "02",
    title: "Why it is needed",
    description:
      "Learn why a concept exists and what problem it solves before writing a single line.",
  },
  {
    number: "03",
    title: "How it works internally",
    description:
      "See memory boxes, data types, and execution flow right in front of you.",
  },
  {
    number: "04",
    title: "What happens on each line",
    description:
      "Track variables and printed output step by step with line-by-line execution traces.",
  },
  {
    number: "05",
    title: "How to build logic independently",
    description:
      "Learn how to break larger problems into small, manageable steps.",
  },
  {
    number: "06",
    title: "Solve problems without memorizing",
    description:
      "Build clear mental models that work on any new problem instead of memorizing syntax.",
  },
];

const AUDIENCE_GROUPS = [
  {
    title: "Absolute Beginners",
    description:
      "People with zero prior coding experience who are writing their very first program.",
  },
  {
    title: "School & College Students",
    description:
      "Students learning Python in class who struggle to connect dry theory with working logic.",
  },
  {
    title: "Self-Taught Learners",
    description:
      "Learners tired of copying video tutorials who want to understand how to think and code on their own.",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Header */}
      <section className="border-b border-border bg-background-secondary/40">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-18">
          <Badge variant="primary">About PyVision</Badge>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
            Python Learning, Made Visual.
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-text-secondary sm:text-lg">
            <strong className="font-semibold text-text-primary">
              See Code. Understand Logic. Build Skills.
            </strong>{" "}
            PyVision is an interactive visual Python learning platform designed
            for people starting from zero — combining clear, simple English
            explanations with live step-by-step execution visuals.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/courses/python" className={buttonVariants("primary", "md")}>
              Explore Python Curriculum
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/learn/python" className={buttonVariants("outline", "md")}>
              Open Learning Workspace
            </Link>
          </div>
        </div>
      </section>

      {/* Teaching Philosophy */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <div className="max-w-2xl">
            <Badge variant="secondary">Teaching Philosophy</Badge>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
              Never Just Show What Code to Write
            </h2>
            <p className="mt-2 text-sm text-text-secondary sm:text-base">
              Every lesson and visualizer on PyVision is built around these 6
              core teaching principles:
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TEACHING_PILLARS.map((pillar) => (
              <Card key={pillar.number}>
                <CardHeader>
                  <span className="font-mono text-xs font-semibold text-accent-primary">
                    PRINCIPLE {pillar.number}
                  </span>
                  <CardTitle className="mt-2 text-base">{pillar.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mt-0 leading-relaxed">
                    {pillar.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Simple English + Who It's For + Honesty */}
      <section className="border-b border-border bg-background-secondary/30">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent-primary/30 bg-accent-primary/15 text-accent-primary">
                  <Languages className="h-5 w-5" aria-hidden="true" />
                </div>
                <CardTitle className="mt-3 text-lg">
                  Plain English, Real Technical Terms
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm leading-relaxed text-text-secondary">
                <p>
                  Heavy textbook wording often makes beginners feel like coding is
                  only for experts. PyVision explains every idea in simple,
                  conversational English using everyday analogies.
                </p>
                <div className="rounded-lg border border-border bg-background-secondary p-3 text-xs text-text-primary">
                  &ldquo;A variable works like a labeled container where we store
                  data so we can use it later.&rdquo;
                </div>
                <p>
                  At the same time, real Python keywords and technical terms stay
                  accurate so you are ready to read real documentation and code.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-success/30 bg-success/15 text-success">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <CardTitle className="mt-3 text-lg">
                  Built on Honesty &amp; Clarity
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm leading-relaxed text-text-secondary">
                <p>
                  PyVision does not use fake statistics, fake testimonials, or
                  misleading promises. Modules that are ready are clearly
                  available, and upcoming modules are honestly marked
                  &ldquo;Coming Soon&rdquo;.
                </p>
                <p>
                  Our visualizers also clearly label curated examples versus
                  real Python execution running inside your browser.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-10">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-accent-secondary" aria-hidden="true" />
              <h2 className="text-xl font-semibold tracking-tight text-text-primary">
                Who PyVision Is Built For
              </h2>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {AUDIENCE_GROUPS.map((group) => (
                <Card key={group.title}>
                  <CardHeader>
                    <CardTitle className="text-base">{group.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-text-secondary">
                      {group.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section>
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-4 py-12 sm:flex-row sm:items-center sm:px-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-accent-primary">
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>READY TO START?</span>
            </div>
            <h2 className="mt-1 text-xl font-semibold text-text-primary sm:text-2xl">
              Check out the 17-Module Python Roadmap
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/courses/python" className={buttonVariants("primary", "md")}>
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              View Python Course
            </Link>
            <Link href="/contact" className={buttonVariants("outline", "md")}>
              <Eye className="h-4 w-4" aria-hidden="true" />
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
