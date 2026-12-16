import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { buttonVariants } from "@/components/ui/Button";

export const metadata = {
  title: "Terms of Service",
  description: "Terms of use for learning and practicing Python on PyVision.",
};

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <Badge variant="secondary">Terms of Service</Badge>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
        Terms of Service
      </h1>
      <p className="mt-3 text-sm text-text-secondary">
        Last updated: December 2026 · Fair and transparent rules for using PyVision.
      </p>

      <div className="mt-8 space-y-5">
        <Card>
          <CardHeader>
            <CardTitle>1. Educational Use</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm leading-relaxed text-text-secondary">
            <p>
              PyVision provides interactive Python lessons, visual execution traces,
              and beginner coding exercises for personal educational use.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>2. Code Execution Responsibility</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm leading-relaxed text-text-secondary">
            <p>
              Browser-based code execution runs inside a Web Worker inside your own
              browser tab. It is designed for learning Python safely, though it is
              not a substitute for a dedicated server security sandbox.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>3. Platform Availability &amp; Updates</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-relaxed text-text-secondary">
            <p>
              Curriculum modules marked &ldquo;Coming Soon&rdquo; are actively planned and will
              be rolled out progressively without breaking core learning paths.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/privacy-policy" className={buttonVariants("outline", "sm")}>
                Privacy Policy
              </Link>
              <Link href="/courses/python" className={buttonVariants("primary", "sm")}>
                View Python Curriculum
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
