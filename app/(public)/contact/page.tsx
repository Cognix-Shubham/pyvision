import Link from "next/link";
import { Mail, MessageSquareText, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { buttonVariants } from "@/components/ui/Button";

export const metadata = {
  title: "Contact",
  description: "How to reach the PyVision team, report lesson issues, or share feedback.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <Badge variant="primary">Contact PyVision</Badge>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
        Questions, Feedback, or Lesson Corrections
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-text-secondary">
        PyVision is built for learners starting from zero. If any explanation
        feels confusing or you spot a bug, we would love to hear from you.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent-primary/30 bg-accent-primary/15 text-accent-primary">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </div>
            <CardTitle className="mt-3">Support &amp; General Inquiries</CardTitle>
            <CardDescription>
              Course questions, curriculum suggestions, or educator partnerships.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-text-secondary">
            <p>
              Email:{" "}
              <a
                href="mailto:hello@pyvision.dev"
                className="font-medium text-accent-secondary hover:underline"
              >
                hello@pyvision.dev
              </a>
            </p>
            <p className="text-xs text-text-secondary">
              Include the lesson title or page URL when reporting a bug so we can
              reproduce it quickly.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent-secondary/30 bg-accent-secondary/15 text-accent-secondary">
              <MessageSquareText className="h-5 w-5" aria-hidden="true" />
            </div>
            <CardTitle className="mt-3">Help While Learning</CardTitle>
            <CardDescription>
              Looking for curriculum details or want to jump back into coding?
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2.5">
            <Link href="/courses/python" className={buttonVariants("primary", "sm")}>
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Python Curriculum
            </Link>
            <Link href="/about" className={buttonVariants("outline", "sm")}>
              About PyVision
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
