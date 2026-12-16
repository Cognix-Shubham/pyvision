import Link from "next/link";
import { BookOpen, Code2 } from "lucide-react";
import { ProjectsCatalogClient } from "@/components/projects";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";
import { GUIDED_PROJECTS } from "@/content/projects";

export const metadata = {
  title: "Python Projects — Basic to Hard",
  description:
    "9 guided Python projects ranging from Basic (Beginner) to Hard with step-by-step tasks, starter code, expected outputs, and line-by-line reasoning.",
};

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="primary">Guided Projects</Badge>
            <Badge variant="success">
              {GUIDED_PROJECTS.length} Projects (Basic to Hard)
            </Badge>
          </div>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
            Python Guided Projects
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-text-secondary">
            Start with Basic projects like Temperature Converter &amp; Calculator,
            and level up to Hard challenges like ATM Simulator &amp; Password
            Strength Analyzer—all running directly in your browser.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link href="/learn/python" className={buttonVariants("outline", "sm")}>
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Learn Roadmap
          </Link>
          <Link href="/playground" className={buttonVariants("ghost", "sm")}>
            <Code2 className="h-4 w-4" aria-hidden="true" />
            Open Playground
          </Link>
        </div>
      </div>

      <ProjectsCatalogClient projects={GUIDED_PROJECTS} />
    </div>
  );
}
