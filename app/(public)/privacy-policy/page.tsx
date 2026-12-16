import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { buttonVariants } from "@/components/ui/Button";

export const metadata = {
  title: "Privacy Policy",
  description: "How PyVision handles learner data, browser code execution, and privacy.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <Badge variant="secondary">Privacy Policy</Badge>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
        Your Privacy at PyVision
      </h1>
      <p className="mt-3 text-sm text-text-secondary">
        Last updated: December 2026 · Plain-language summary of what we collect and why.
      </p>

      <div className="mt-8 space-y-5">
        <Card>
          <CardHeader>
            <CardTitle>1. Minimal Data Principle</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm leading-relaxed text-text-secondary">
            <p>
              You can browse PyVision&apos;s public course pages, curriculum roadmap, and
              learning previews without creating an account or sharing personal details.
            </p>
            <p>
              When account features are enabled, we only collect what is needed to
              save your learning progress (such as your name, email, completed
              lessons, and practice submissions).
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>2. Browser-Side Python Execution</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm leading-relaxed text-text-secondary">
            <p>
              PyVision runs interactive Python code directly inside your browser
              using a Web Worker (Pyodide). Your playground experiments do not
              require sending code to a remote execution server.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>3. Questions About Your Data</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-relaxed text-text-secondary">
            <p>
              We do not sell learner data or run third-party ad trackers. If you
              have any privacy questions, reach out via our contact page.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className={buttonVariants("outline", "sm")}>
                Contact Us
              </Link>
              <Link href="/courses/python" className={buttonVariants("primary", "sm")}>
                Explore Python Course
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
