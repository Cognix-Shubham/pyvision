import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Code2,
  Cpu,
  GitBranch,
  Layers,
  Sparkles,
  Terminal,
} from "lucide-react";
import { getPythonCurriculumSummary } from "@/content/curriculum";
import { GUIDED_PROJECTS } from "@/content/projects";
import { ALL_PRACTICE_QUESTIONS } from "@/content/questions";
import { Logo } from "./Logo";

const FOOTER_SECTIONS = [
  {
    index: "01",
    title: "Learn",
    accentClass: "text-accent-primary",
    links: [
      { href: "/courses", label: "Courses", route: "/courses" },
      { href: "/courses/python", label: "Python Roadmap", route: "/courses/python" },
      { href: "/practice", label: "Practice Library", route: "/practice" },
      { href: "/projects", label: "Guided Projects", route: "/projects" },
    ],
  },
  {
    index: "02",
    title: "Platform",
    accentClass: "text-accent-secondary",
    links: [
      { href: "/playground", label: "Playground", route: "/playground" },
      { href: "/about", label: "About PyVision", route: "/about" },
      { href: "/contact", label: "Contact", route: "/contact" },
    ],
  },
  {
    index: "03",
    title: "Legal",
    accentClass: "text-success",
    links: [
      { href: "/privacy-policy", label: "Privacy Policy", route: "/privacy" },
      { href: "/terms-of-service", label: "Terms of Service", route: "/terms" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();
  const curriculum = getPythonCurriculumSummary();
  const totalQuestions = ALL_PRACTICE_QUESTIONS.length;
  const totalProjects = GUIDED_PROJECTS.length;

  const stackMetrics = [
    { label: "Modules", value: `${curriculum.totalModules}`, tone: "text-accent-primary" },
    { label: "Challenges", value: `${totalQuestions}`, tone: "text-accent-secondary" },
    { label: "Projects", value: `${totalProjects}`, tone: "text-warning" },
    { label: "Setup", value: "0s Browser", tone: "text-success" },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-border bg-background-secondary/90">
      {/* Top gradient syntax-accent hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-accent-secondary via-accent-primary to-success"
      />

      {/* Subtle developer dot-grid & dual ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--border-strong)_1px,transparent_1px)] [background-size:22px_22px] opacity-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-accent-primary/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 h-64 w-64 rounded-full bg-accent-secondary/12 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Brand + Developer Code Editor Card */}
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-3">
              <Logo subtitle="Visual Python Platform" />
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-primary/30 bg-accent-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent-primary">
                <Terminal className="h-3 w-3" aria-hidden="true" />
                v0.1.0
              </span>
            </div>

            <p className="mt-3.5 max-w-md text-sm leading-relaxed text-text-secondary">
              See Code. Understand Logic. Build Skills. Visual Python learning in
              simple English for absolute beginners.
            </p>

            {/* IDE Code Card */}
            <div className="mt-5 max-w-md overflow-hidden rounded-2xl border border-border-strong bg-card/95 shadow-[0_14px_34px_-18px_rgba(15,23,42,0.5)]">
              <div className="flex items-center justify-between border-b border-border bg-background/70 px-4 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-error/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-warning/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-success/80" />
                </div>
                <span className="font-mono text-[11px] font-medium text-text-secondary">
                  pyvision.config.py
                </span>
                <span className="rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[9px] text-text-secondary">
                  UTF-8
                </span>
              </div>

              <div className="grid grid-cols-[24px_1fr] gap-x-3 px-4 py-3.5 font-mono text-xs leading-6">
                <div
                  aria-hidden="true"
                  className="select-none text-right text-text-secondary/45"
                >
                  <div>1</div>
                  <div>2</div>
                  <div>3</div>
                  <div>4</div>
                  <div>5</div>
                </div>
                <div className="min-w-0 overflow-x-auto">
                  <p className="text-text-secondary/75">
                    # See Code. Understand Logic.
                  </p>
                  <p>
                    <span className="text-accent-primary">class</span>{" "}
                    <span className="text-warning font-medium">PyVision</span>
                    <span className="text-text-secondary">:</span>
                  </p>
                  <p className="pl-4">
                    <span className="text-accent-secondary">runtime</span>
                    <span className="text-text-secondary"> = </span>
                    <span className="text-success">&quot;Pyodide (WASM)&quot;</span>
                  </p>
                  <p className="pl-4">
                    <span className="text-accent-secondary">stack</span>
                    <span className="text-text-secondary"> = </span>
                    <span className="text-text-primary">[</span>
                    <span className="text-success">&quot;Next.js&quot;</span>
                    <span className="text-text-secondary">, </span>
                    <span className="text-success">&quot;Python&quot;</span>
                    <span className="text-text-primary">]</span>
                  </p>
                  <p className="pl-4">
                    <span className="text-accent-secondary">author</span>
                    <span className="text-text-secondary"> = </span>
                    <span className="font-semibold text-accent-primary">
                      &quot;Shubham Mishra&quot;
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Developer Action Pills */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <Link
                href="/playground"
                className="group/fbtn inline-flex items-center gap-2 rounded-xl border border-accent-secondary/40 bg-accent-secondary/10 px-3.5 py-2 font-mono text-xs font-medium text-accent-secondary transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-secondary hover:bg-accent-secondary/15"
              >
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Playground</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover/fbtn:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/practice"
                className="group/fbtn inline-flex items-center gap-2 rounded-xl border border-border-strong bg-card/85 px-3.5 py-2 font-mono text-xs font-medium text-text-primary transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-primary/55 hover:text-accent-primary"
              >
                <Layers className="h-3.5 w-3.5 text-accent-primary" aria-hidden="true" />
                <span>{totalQuestions} Challenges</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Indexed Navigation Cards + Live Platform Stats */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-7 lg:pl-4">
            <div className="grid gap-4 sm:grid-cols-3">
              {FOOTER_SECTIONS.map((section) => (
                <div
                  key={section.title}
                  className="rounded-2xl border border-border bg-card/65 p-4 backdrop-blur-sm transition-colors hover:border-border-strong hover:bg-card/90"
                >
                  <h2 className="flex items-center gap-2 border-b border-border/80 pb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-text-primary">
                    <span className={section.accentClass}>{section.index}</span>
                    <span className="text-text-secondary/50" aria-hidden="true">
                      {"//"}
                    </span>
                    <span>{section.title}</span>
                  </h2>
                  <ul className="mt-3 space-y-2 text-sm text-text-secondary">
                    {section.links.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="group flex items-center justify-between gap-2 rounded-lg px-1.5 py-1 transition-all duration-150 hover:bg-background-secondary/80 hover:text-text-primary"
                        >
                          <span className="inline-flex items-center gap-1.5">
                            <ChevronRight
                              className="h-3.5 w-3.5 text-accent-primary/70 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent-primary"
                              aria-hidden="true"
                            />
                            <span>{item.label}</span>
                          </span>
                          <span className="hidden font-mono text-[10px] text-text-secondary/50 opacity-0 transition-opacity group-hover:inline group-hover:opacity-100">
                            {item.route}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Platform Telemetry Bar */}
            <div className="grid grid-cols-2 gap-3 rounded-2xl border border-border bg-card/65 p-4 sm:grid-cols-4">
              {stackMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-border/70 bg-background-secondary/70 px-3 py-2.5"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                    {metric.label}
                  </p>
                  <p className={`mt-1 font-mono text-sm font-bold ${metric.tone}`}>
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom IDE Status Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 rounded-2xl border border-border-strong/80 bg-card/85 px-4 py-3 text-xs text-text-secondary backdrop-blur-md md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 font-mono">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-accent-secondary/30 bg-accent-secondary/10 px-2 py-0.5 text-[11px] font-medium text-accent-secondary">
              <GitBranch className="h-3 w-3" aria-hidden="true" />
              main
            </span>
            <span>© {year} PyVision</span>
            <span className="hidden text-border-strong sm:inline" aria-hidden="true">
              |
            </span>
            <span className="inline-flex items-center gap-2 text-text-secondary">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              <span>status: online</span>
            </span>
            <span className="hidden text-border-strong sm:inline" aria-hidden="true">
              |
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Cpu className="h-3.5 w-3.5 text-accent-secondary" aria-hidden="true" />
              <span>Next.js 16 + Pyodide</span>
            </span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-xl border border-accent-primary/40 bg-gradient-to-r from-accent-primary/15 via-accent-secondary/10 to-accent-primary/15 px-3.5 py-1.5 font-mono text-xs text-text-primary shadow-xs">
            <Code2 className="h-3.5 w-3.5 text-accent-primary" aria-hidden="true" />
            <span className="text-text-secondary">Made by</span>
            <span className="bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text font-bold text-transparent">
              Shubham Mishra
            </span>
            <Sparkles className="h-3 w-3 text-accent-secondary" aria-hidden="true" />
          </div>
        </div>
      </div>
    </footer>
  );
}
