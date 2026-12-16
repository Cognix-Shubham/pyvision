import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Bug,
  CheckCircle2,
  Code2,
  Cpu,
  Eye,
  FolderGit2,
  Lightbulb,
  ListChecks,
  PlayCircle,
  Sparkles,
  Target,
  Terminal,
  TrendingUp,
} from "lucide-react";
import { HeroVisualizerPreview } from "@/components/landing/HeroVisualizerPreview";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import {
  PYTHON_CURRICULUM_MODULES,
  getPythonCurriculumSummary,
} from "@/content/curriculum";
import { GUIDED_PROJECTS } from "@/content/projects";
import { ALL_PRACTICE_QUESTIONS } from "@/content/questions";
import { cn } from "@/lib/utils";

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Learn",
    subtitle: "Simple English + Real-Life Examples",
    description:
      "Every topic is explained from scratch: what the code means, why it is needed, and how it connects to everyday life.",
    href: "/learn/python",
    ctaLabel: "Browse Lessons",
    icon: BookOpen,
    accentClass: "border-accent-primary/30 bg-accent-primary/15 text-accent-primary",
    cardHoverClass:
      "hover:border-accent-primary/60 hover:shadow-[0_16px_38px_-14px_rgba(139,92,246,0.42)]",
    topBarClass: "bg-accent-primary",
    glowClass: "from-accent-primary/15 via-transparent to-transparent",
    ctaHoverClass: "group-hover:text-accent-primary",
  },
  {
    step: "02",
    title: "Visualize",
    subtitle: "Line-by-Line Memory & Execution",
    description:
      "Do not just read code — watch how variables are stored in memory boxes, how conditions branch, and how loops iterate.",
    href: "/learn/python/what-is-a-variable",
    ctaLabel: "Try Variable Visualizer",
    icon: Eye,
    accentClass:
      "border-accent-secondary/30 bg-accent-secondary/15 text-accent-secondary",
    cardHoverClass:
      "hover:border-accent-secondary/60 hover:shadow-[0_16px_38px_-14px_rgba(59,130,246,0.42)]",
    topBarClass: "bg-accent-secondary",
    glowClass: "from-accent-secondary/15 via-transparent to-transparent",
    ctaHoverClass: "group-hover:text-accent-secondary",
  },
  {
    step: "03",
    title: "Practice",
    subtitle: "Browser Playground & Logic Challenges",
    description:
      "Run real Python code right inside your browser, solve quick quizzes, and build your own logic on beginner exercises.",
    href: "/playground",
    ctaLabel: "Open Playground",
    icon: Code2,
    accentClass: "border-success/30 bg-success/15 text-success",
    cardHoverClass:
      "hover:border-success/60 hover:shadow-[0_16px_38px_-14px_rgba(34,197,94,0.36)]",
    topBarClass: "bg-success",
    glowClass: "from-success/15 via-transparent to-transparent",
    ctaHoverClass: "group-hover:text-success",
  },
];

type FeatureTone = "purple" | "blue" | "green" | "amber";

const FEATURE_TONE_STYLES: Record<
  FeatureTone,
  {
    cardHover: string;
    iconBox: string;
    topGlow: string;
    spotlight: string;
    titleHover: string;
  }
> = {
  purple: {
    cardHover:
      "hover:border-accent-primary/60 hover:shadow-[0_14px_34px_-12px_rgba(139,92,246,0.4)]",
    iconBox:
      "text-accent-primary group-hover:border-accent-primary/50 group-hover:bg-accent-primary/15",
    topGlow: "bg-accent-primary",
    spotlight: "from-accent-primary/15 via-transparent to-transparent",
    titleHover: "group-hover:text-accent-primary",
  },
  blue: {
    cardHover:
      "hover:border-accent-secondary/60 hover:shadow-[0_14px_34px_-12px_rgba(59,130,246,0.4)]",
    iconBox:
      "text-accent-secondary group-hover:border-accent-secondary/50 group-hover:bg-accent-secondary/15",
    topGlow: "bg-accent-secondary",
    spotlight: "from-accent-secondary/15 via-transparent to-transparent",
    titleHover: "group-hover:text-accent-secondary",
  },
  green: {
    cardHover:
      "hover:border-success/60 hover:shadow-[0_14px_34px_-12px_rgba(34,197,94,0.34)]",
    iconBox:
      "text-success group-hover:border-success/50 group-hover:bg-success/15",
    topGlow: "bg-success",
    spotlight: "from-success/15 via-transparent to-transparent",
    titleHover: "group-hover:text-success",
  },
  amber: {
    cardHover:
      "hover:border-warning/60 hover:shadow-[0_14px_34px_-12px_rgba(245,158,11,0.32)]",
    iconBox:
      "text-warning group-hover:border-warning/50 group-hover:bg-warning/15",
    topGlow: "bg-warning",
    spotlight: "from-warning/15 via-transparent to-transparent",
    titleHover: "group-hover:text-warning",
  },
};

const FEATURES: Array<{
  title: string;
  description: string;
  href: string;
  icon: typeof Eye;
  tone: FeatureTone;
}> = [
  {
    title: "Visual Concept Learning",
    description:
      "Understand variables, data types, conditions, and loops with interactive visual models instead of dry theory.",
    href: "/learn/python/what-is-a-variable",
    icon: Eye,
    tone: "purple",
  },
  {
    title: "Step-by-Step Code Execution",
    description:
      "Follow every line with live variable states, active line highlights, printed output, and plain-English explanations.",
    href: "/learn/python/for-loops-range",
    icon: PlayCircle,
    tone: "blue",
  },
  {
    title: "Interactive Python Playground",
    description:
      "Write and run Python directly in your browser without installing anything, and see clear real tracebacks.",
    href: "/playground",
    icon: Cpu,
    tone: "green",
  },
  {
    title: "Logic Building",
    description:
      "Learn how to break problems into clear steps and think independently instead of memorizing syntax.",
    href: "/learn/python/thinking-step-by-step",
    icon: Lightbulb,
    tone: "amber",
  },
  {
    title: "Practice Questions",
    description:
      "Beginner-friendly coding challenges for core topics with 4-level progressive hints whenever you get stuck.",
    href: "/practice",
    icon: ListChecks,
    tone: "blue",
  },
  {
    title: "Beginner Projects",
    description:
      "Build guided mini-projects like a Calculator, Number Guessing Game, Simple Quiz, and To-Do List.",
    href: "/projects",
    icon: FolderGit2,
    tone: "purple",
  },
  {
    title: "Progress Tracking",
    description:
      "Track which lessons you have completed, which topics you have practiced, and what to learn next.",
    href: "/dashboard",
    icon: TrendingUp,
    tone: "green",
  },
  {
    title: "Gamified Learning",
    description:
      "Stay consistent with real activity-based XP, daily streaks, and milestone badges.",
    href: "/achievements",
    icon: Award,
    tone: "amber",
  },
];

const WHY_PYVISION = [
  {
    title: "Zero Jargon, Simple English",
    description:
      "Concepts are explained in plain, everyday English while keeping real Python keywords and syntax clear from day one.",
    icon: BookOpen,
    orb: "bg-accent-secondary/35",
    topBar: "bg-gradient-to-r from-accent-secondary to-accent-primary",
    iconBox:
      "border-accent-secondary/30 bg-accent-secondary/10 text-accent-secondary group-hover/why:border-accent-secondary/60 group-hover/why:bg-accent-secondary/20",
    hoverCard:
      "hover:border-accent-secondary/60 hover:shadow-[0_14px_34px_-12px_rgba(59,130,246,0.36)]",
  },
  {
    title: "Understand Before Writing",
    description:
      "Every lesson explains why a feature exists and how it works inside memory so you never freeze on unfamiliar problems.",
    icon: Lightbulb,
    orb: "bg-warning/35",
    topBar: "bg-gradient-to-r from-warning to-accent-primary",
    iconBox:
      "border-warning/30 bg-warning/10 text-warning group-hover/why:border-warning/60 group-hover/why:bg-warning/20",
    hoverCard:
      "hover:border-warning/60 hover:shadow-[0_14px_34px_-12px_rgba(245,158,11,0.34)]",
  },
  {
    title: "Honest Traces & Real Execution",
    description:
      "Curated visual examples are clearly labelled, and the built-in playground runs real Python inside your browser.",
    icon: Eye,
    orb: "bg-accent-primary/35",
    topBar: "bg-gradient-to-r from-accent-primary to-success",
    iconBox:
      "border-accent-primary/30 bg-accent-primary/10 text-accent-primary group-hover/why:border-accent-primary/60 group-hover/why:bg-accent-primary/20",
    hoverCard:
      "hover:border-accent-primary/60 hover:shadow-[0_14px_34px_-12px_rgba(139,92,246,0.38)]",
  },
  {
    title: "Built for First-Time Coders",
    description:
      "No heavy setup and no overwhelming documentation dump — just clear steps, instant feedback, and steady confidence.",
    icon: Target,
    orb: "bg-success/35",
    topBar: "bg-gradient-to-r from-success to-accent-secondary",
    iconBox:
      "border-success/30 bg-success/10 text-success group-hover/why:border-success/60 group-hover/why:bg-success/20",
    hoverCard:
      "hover:border-success/60 hover:shadow-[0_14px_34px_-12px_rgba(34,197,94,0.34)]",
  },
];

export default function HomePage() {
  const summary = getPythonCurriculumSummary();
  const debugCount = ALL_PRACTICE_QUESTIONS.filter(
    (q) => q.questionType === "debug"
  ).length;
  const codingCount = ALL_PRACTICE_QUESTIONS.length - debugCount;

  const platformFacts = [
    {
      value: `${summary.availableLessons} Visual Lessons`,
      label:
        summary.comingSoonModulesCount > 0
          ? `Modules 1–${summary.availableModulesCount} live · ${summary.totalModules} total`
          : `All Modules 1–${summary.totalModules} live`,
      href: "/learn/python",
      icon: BookOpen,
      tone: "text-accent-primary",
      hover: "hover:border-accent-primary/55 hover:shadow-[0_10px_26px_-12px_rgba(139,92,246,0.4)]",
    },
    {
      value: `${ALL_PRACTICE_QUESTIONS.length} Practice Tasks`,
      label: `${codingCount} Coding + ${debugCount} Debug`,
      href: "/practice",
      icon: Bug,
      tone: "text-warning",
      hover: "hover:border-warning/55 hover:shadow-[0_10px_26px_-12px_rgba(245,158,11,0.35)]",
    },
    {
      value: `${GUIDED_PROJECTS.length} Guided Projects`,
      label: "Step-by-step mini apps",
      href: "/projects",
      icon: FolderGit2,
      tone: "text-accent-secondary",
      hover: "hover:border-accent-secondary/55 hover:shadow-[0_10px_26px_-12px_rgba(59,130,246,0.4)]",
    },
    {
      value: "0 Setup Needed",
      label: "Real Python in your browser",
      href: "/playground",
      icon: Terminal,
      tone: "text-success",
      hover: "hover:border-success/55 hover:shadow-[0_10px_26px_-12px_rgba(34,197,94,0.35)]",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        {/* Subtle developer dot-grid & dual ambient spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(var(--border-strong)_1px,transparent_1px)] [background-size:24px_24px] opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 -z-10 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.18),transparent_68%)] blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-1/6 top-8 -z-10 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.14),transparent_68%)] blur-2xl"
        />

        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <Badge variant="primary" className="shadow-sm">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Beginner-Friendly Visual Python Platform
              </Badge>
              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-text-primary sm:text-5xl sm:leading-[1.12]">
                Learn Python Visually, From Zero.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
                Confused by programming? Start from zero and understand Python
                through interactive visualizations, simple English explanations,
                and hands-on coding.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/learn/python"
                  className={buttonVariants(
                    "primary",
                    "lg",
                    "group/hcta relative overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-8px_rgba(139,92,246,0.65)] active:translate-y-0"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-500 ease-out group-hover/hcta:translate-x-[350%]"
                  />
                  <span className="relative z-10">Start Learning Free</span>
                  <ArrowRight
                    className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover/hcta:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="#how-it-works"
                  className={buttonVariants(
                    "outline",
                    "lg",
                    "transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-primary/50 hover:shadow-[0_8px_20px_-8px_rgba(139,92,246,0.35)] active:translate-y-0"
                  )}
                >
                  Explore How It Works
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-text-secondary">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />
                  Zero prior coding experience needed
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />
                  {summary.totalModules}-module structured roadmap
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />
                  Runs directly in your browser
                </span>
              </div>
            </div>

            <div className="relative lg:col-span-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-tr from-accent-primary/15 via-accent-secondary/10 to-transparent blur-2xl"
              />
              <HeroVisualizerPreview />
            </div>
          </div>

          {/* Real Platform Facts Strip */}
          <div className="mt-12 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {platformFacts.map((fact) => {
              const Icon = fact.icon;
              return (
                <Link
                  key={fact.value}
                  href={fact.href}
                  className={cn(
                    "group/fact flex items-center gap-3.5 rounded-xl border border-border bg-card/85 px-4 py-3.5 backdrop-blur-xs transition-all duration-250 ease-out hover:-translate-y-1",
                    fact.hover
                  )}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-strong bg-background-secondary transition-transform duration-250 group-hover/fact:scale-110 group-hover/fact:-rotate-6">
                    <Icon className={cn("h-4 w-4", fact.tone)} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-text-primary">
                      {fact.value}
                    </p>
                    <p className="truncate text-xs text-text-secondary">
                      {fact.label}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-text-secondary/60 transition-transform duration-200 group-hover/fact:translate-x-1 group-hover/fact:text-text-primary"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="border-b border-border bg-background-secondary/40">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="max-w-2xl">
            <Badge variant="secondary">How It Works</Badge>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
              Three Simple Steps to Actually Understand Code
            </h2>
            <p className="mt-2 text-sm text-text-secondary sm:text-base">
              Memorizing syntax stops working the moment a question changes. PyVision
              builds your mental model first.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {HOW_IT_WORKS.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.title} href={item.href} className="group block h-full">
                  <Card
                    className={`relative flex h-full flex-col justify-between overflow-hidden transition-all duration-300 ease-out group-hover:-translate-y-1.5 group-hover:bg-card ${item.cardHoverClass}`}
                  >
                    {/* Top accent line that sweeps in on hover */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 ${item.topBarClass}`}
                    />
                    {/* Subtle corner radial tint on hover */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${item.glowClass}`}
                    />

                    <CardHeader className="relative">
                      <div className="flex items-center justify-between">
                        <span
                          className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3 ${item.accentClass}`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="rounded-md border border-border bg-background-secondary/80 px-2 py-0.5 font-mono text-xs font-semibold text-text-secondary transition-colors duration-300 group-hover:border-border-strong group-hover:text-text-primary">
                          STEP {item.step}
                        </span>
                      </div>
                      <CardTitle className={`mt-4 text-lg transition-colors duration-200 ${item.ctaHoverClass}`}>
                        {item.title}
                      </CardTitle>
                      <p className="mt-1 text-xs font-medium text-accent-secondary">
                        {item.subtitle}
                      </p>
                    </CardHeader>

                    <CardContent className="relative flex flex-1 flex-col justify-between gap-4">
                      <CardDescription className="mt-0 leading-relaxed">
                        {item.description}
                      </CardDescription>

                      <div className={`inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary transition-colors duration-200 ${item.ctaHoverClass}`}>
                        <span>{item.ctaLabel}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Feature Cards Section */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <Badge variant="primary">Platform Features</Badge>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
                Everything You Need to Go From Confusion to Clarity
              </h2>
              <p className="mt-2 text-sm text-text-secondary sm:text-base">
                Every tool is designed with one clear purpose — zero clutter.
              </p>
            </div>
            <Link href="/courses/python" className={buttonVariants("outline", "sm")}>
              Inspect Full Course
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              const tone = FEATURE_TONE_STYLES[feature.tone];
              return (
                <Link
                  key={feature.title}
                  href={feature.href}
                  className="group block h-full"
                >
                  <Card
                    className={`relative flex h-full flex-col justify-between overflow-hidden transition-all duration-300 ease-out group-hover:-translate-y-1.5 ${tone.cardHover}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 ${tone.topGlow}`}
                    />
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${tone.spotlight}`}
                    />

                    <CardHeader className="relative">
                      <div className="flex items-center justify-between">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-lg border border-border-strong bg-background-secondary transition-all duration-300 ease-out group-hover:scale-110 group-hover:rotate-3 ${tone.iconBox}`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <ArrowRight
                          className={`h-4 w-4 text-text-secondary/50 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100 ${tone.titleHover}`}
                          aria-hidden="true"
                        />
                      </div>
                      <CardTitle
                        className={`mt-3 text-base transition-colors duration-200 ${tone.titleHover}`}
                      >
                        {feature.title}
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="relative">
                      <p className="text-sm leading-relaxed text-text-secondary transition-colors duration-200 group-hover:text-text-primary/90">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 17-Module Python Roadmap Section */}
      <section className="border-b border-border bg-background-secondary/40">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Badge variant="secondary">Structured Curriculum</Badge>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
                Complete {summary.totalModules}-Module Python Roadmap
              </h2>
              <p className="mt-2 text-sm text-text-secondary sm:text-base">
                {summary.comingSoonModulesCount > 0
                  ? `Modules 1–${summary.availableModulesCount} form the core beginner track (${summary.availableLessons} lessons), while Modules ${summary.availableModulesCount + 1}–${summary.totalModules} extend your journey into data structures, functions, files, and OOP.`
                  : `All ${summary.totalModules} modules (${summary.availableLessons} interactive lessons) are unlocked — from first print() statements and loops to dictionaries, recursion, files, and OOP.`}
              </p>
            </div>
            <Link href="/courses/python" className={buttonVariants("primary", "md")}>
              View All Lesson Titles
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PYTHON_CURRICULUM_MODULES.map((mod) => {
              const isAvailable = mod.status === "available";
              const modNumber = String(mod.id).padStart(2, "0");
              const targetHref =
                isAvailable && mod.lessons[0]
                  ? `/learn/python/${mod.lessons[0].slug}`
                  : "/courses/python";

              return (
                <Link key={mod.id} href={targetHref} className="group block h-full">
                  <Card
                    className={`relative flex h-full flex-col justify-between overflow-hidden transition-all duration-300 ease-out group-hover:-translate-y-1.5 ${
                      isAvailable
                        ? "hover:border-accent-primary/65 hover:shadow-[0_18px_40px_-14px_rgba(139,92,246,0.45)]"
                        : "hover:border-accent-secondary/50 hover:shadow-[0_14px_32px_-14px_rgba(59,130,246,0.3)]"
                    }`}
                  >
                    {/* Animated gradient top edge */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 ${
                        isAvailable
                          ? "bg-gradient-to-r from-accent-secondary via-accent-primary to-success"
                          : "bg-gradient-to-r from-accent-secondary/80 to-accent-primary/70"
                      }`}
                    />
                    {/* Soft radial ambient glow on hover */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${
                        isAvailable
                          ? "from-accent-primary/15 via-accent-secondary/5 to-transparent"
                          : "from-accent-secondary/12 via-transparent to-transparent"
                      }`}
                    />
                    {/* Faint watermark number that illuminates on hover */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -right-2 -top-3 select-none font-mono text-6xl font-bold tracking-tighter transition-all duration-300 ease-out group-hover:scale-110 ${
                        isAvailable
                          ? "text-accent-primary/10 group-hover:text-accent-primary/20"
                          : "text-text-secondary/10 group-hover:text-accent-secondary/20"
                      }`}
                    >
                      {modNumber}
                    </span>

                    <CardHeader className="relative pb-2">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-md border px-2 py-0.5 font-mono text-xs font-semibold transition-colors duration-300 ${
                            isAvailable
                              ? "border-accent-secondary/30 bg-accent-secondary/10 text-accent-secondary group-hover:border-accent-primary/50 group-hover:bg-accent-primary/15 group-hover:text-accent-primary"
                              : "border-border bg-background-secondary/80 text-text-secondary group-hover:border-accent-secondary/40 group-hover:text-accent-secondary"
                          }`}
                        >
                          MODULE {modNumber}
                        </span>
                        <Badge variant={isAvailable ? "success" : "default"}>
                          {isAvailable ? "Available" : "Coming Soon"}
                        </Badge>
                      </div>
                      <CardTitle
                        className={`mt-2.5 text-base transition-colors duration-200 ${
                          isAvailable
                            ? "group-hover:text-text-primary"
                            : "group-hover:text-accent-secondary"
                        }`}
                      >
                        {mod.title}
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="relative flex flex-1 flex-col justify-between pt-1">
                      <p className="text-xs leading-relaxed text-text-secondary transition-colors duration-200 group-hover:text-text-primary/90">
                        {mod.hinglishTagline}
                      </p>
                      <div className="mt-4 flex items-center justify-between border-t border-border pt-2.5 text-xs text-text-secondary transition-colors duration-200 group-hover:border-border-strong">
                        <div className="flex items-center gap-2.5">
                          <span>{mod.lessons.length} lessons</span>
                          <span>·</span>
                          <span>{mod.difficulty}</span>
                        </div>
                        <span
                          className={`inline-flex items-center gap-1 font-medium transition-colors duration-200 ${
                            isAvailable
                              ? "text-accent-primary group-hover:text-success"
                              : "text-text-secondary group-hover:text-accent-secondary"
                          }`}
                        >
                          {isAvailable ? "Open" : "Syllabus"}
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Guided Projects & Debug Showcase */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Badge variant="success">Hands-On Practice</Badge>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
                Build Real Mini-Projects &amp; Debug Real Bugs
              </h2>
              <p className="mt-2 text-sm text-text-secondary sm:text-base">
                Apply what you learn immediately with {GUIDED_PROJECTS.length}{" "}
                guided Python mini-apps and {debugCount} Module 1–6 debugging
                challenges verified in browser Python.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/projects"
                className={buttonVariants(
                  "outline",
                  "sm",
                  "transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-primary/50"
                )}
              >
                All {GUIDED_PROJECTS.length} Projects
              </Link>
              <Link
                href="/practice?type=debug"
                className={buttonVariants(
                  "primary",
                  "sm",
                  "transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_22px_-6px_rgba(139,92,246,0.55)]"
                )}
              >
                Try {debugCount} Debug Challenges
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GUIDED_PROJECTS.filter((p) =>
              [
                "temperature-unit-converter",
                "calculator",
                "simple-quiz",
                "to-do-list",
                "atm-bank-simulator",
              ].includes(p.slug)
            ).map((project, idx) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group/lproj block h-full"
              >
                <Card className="relative flex h-full flex-col justify-between overflow-hidden transition-all duration-300 ease-out group-hover/lproj:-translate-y-1.5 group-hover/lproj:border-accent-primary/60 group-hover/lproj:shadow-[0_16px_38px_-14px_rgba(139,92,246,0.42)]">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-success via-accent-secondary to-accent-primary transition-transform duration-300 ease-out group-hover/lproj:scale-x-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-accent-primary/35 blur-2xl opacity-0 transition-opacity duration-300 group-hover/lproj:opacity-75"
                  />
                  <CardHeader className="relative pb-2">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="outline" className="text-[11px]">
                        Project 0{idx + 1} · {project.difficulty}
                      </Badge>
                      <span className="font-mono text-xs text-text-secondary">
                        {project.estimatedMinutes}m
                      </span>
                    </div>
                    <CardTitle className="mt-2.5 flex items-center justify-between gap-2 text-base transition-colors group-hover/lproj:text-accent-primary">
                      <span>{project.title}</span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-text-secondary transition-transform duration-200 group-hover/lproj:translate-x-1 group-hover/lproj:text-accent-primary"
                        aria-hidden="true"
                      />
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="relative pt-0">
                    <p className="text-xs leading-relaxed text-text-secondary">
                      {project.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}

            {/* 6th Card: 30 Debug & Fix Challenges */}
            <Link href="/practice?type=debug" className="group/ldbg block h-full">
              <Card className="relative flex h-full flex-col justify-between overflow-hidden border-warning/35 bg-warning/5 transition-all duration-300 ease-out group-hover/ldbg:-translate-y-1.5 group-hover/ldbg:border-warning/70 group-hover/ldbg:shadow-[0_16px_38px_-14px_rgba(245,158,11,0.38)]">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-warning to-accent-primary transition-transform duration-300 ease-out group-hover/ldbg:scale-x-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-warning/35 blur-2xl opacity-0 transition-opacity duration-300 group-hover/ldbg:opacity-75"
                />
                <CardHeader className="relative pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="warning" className="text-[11px]">
                      <Bug className="h-3 w-3" aria-hidden="true" />
                      {debugCount} Debug Tasks
                    </Badge>
                    <span className="font-mono text-xs text-warning">
                      Modules 1–{summary.availableModulesCount}
                    </span>
                  </div>
                  <CardTitle className="mt-2.5 flex items-center justify-between gap-2 text-base text-text-primary transition-colors group-hover/ldbg:text-warning">
                    <span>Find &amp; Fix Broken Code</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-warning transition-transform duration-200 group-hover/ldbg:translate-x-1"
                      aria-hidden="true"
                    />
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative pt-0">
                  <p className="text-xs leading-relaxed text-text-secondary">
                    5 realistic beginner bug challenges for every live module —
                    spot missing quotes, type mismatches, off-by-one loops, and
                    verify fixes against real tests.
                  </p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Why PyVision Section */}
      <section className="border-b border-border bg-background-secondary/35">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <Badge variant="primary">Why PyVision</Badge>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
                See Code. Understand Logic. Build Skills.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
                Most tutorials jump straight into syntax and assume you already know
                how a computer thinks. PyVision slows down at the exact moments
                beginners get stuck — variables, types, conditions, and loops — and
                makes them visible.
              </p>
              <div className="mt-6">
                <Link
                  href="/about"
                  className={buttonVariants(
                    "outline",
                    "md",
                    "transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-primary/55 hover:shadow-[0_8px_20px_-8px_rgba(139,92,246,0.35)]"
                  )}
                >
                  Read Our Teaching Philosophy
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {WHY_PYVISION.map((reason) => {
                const Icon = reason.icon;
                return (
                  <Card
                    key={reason.title}
                    className={cn(
                      "group/why relative overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1",
                      reason.hoverCard
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-300 ease-out group-hover/why:scale-x-100",
                        reason.topBar
                      )}
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full blur-2xl opacity-0 transition-opacity duration-300 group-hover/why:opacity-75",
                        reason.orb
                      )}
                    />
                    <CardHeader className="relative">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={cn(
                            "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ease-out group-hover/why:scale-110 group-hover/why:-rotate-6",
                            reason.iconBox
                          )}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <CardTitle className="text-base">{reason.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="relative">
                      <p className="text-sm leading-relaxed text-text-secondary transition-colors group-hover/why:text-text-primary/90">
                        {reason.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="group/fcta relative mx-auto max-w-5xl overflow-hidden rounded-2xl border border-accent-primary/30 bg-card/85 px-6 py-12 text-center shadow-[0_20px_50px_-22px_rgba(139,92,246,0.35)] transition-all duration-300 hover:border-accent-primary/55 sm:px-12 sm:py-16">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent-secondary via-accent-primary to-success"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-accent-primary/20 blur-3xl transition-opacity duration-300 group-hover/fcta:opacity-100"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-accent-secondary/20 blur-3xl transition-opacity duration-300 group-hover/fcta:opacity-100"
          />

          <div className="relative">
            <Badge variant="primary">Zero to Confident</Badge>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-text-primary sm:text-4xl">
              Your Coding Journey Starts Here.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base">
              Explore the full {summary.totalModules}-module Python syllabus, try
              the visual learning workspace, and build real programming logic
              step by step.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/learn/python"
                className={buttonVariants(
                  "primary",
                  "lg",
                  "group/fbtn relative overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-8px_rgba(139,92,246,0.65)]"
                )}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-500 ease-out group-hover/fbtn:translate-x-[350%]"
                />
                <span className="relative z-10">Start Learning Free</span>
                <ArrowRight
                  className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover/fbtn:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/courses/python"
                className={buttonVariants(
                  "outline",
                  "lg",
                  "transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-primary/50"
                )}
              >
                Explore Python Course
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
