import * as React from "react";
import Link from "next/link";
import { getPythonCurriculumSummary } from "@/content/curriculum";
import { GUIDED_PROJECTS } from "@/content/projects";
import { ALL_PRACTICE_QUESTIONS } from "@/content/questions";
import { ThemeToggle } from "@/components/theme";
import { DemoModeNotice } from "@/components/ui/DemoModeNotice";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { Sidebar } from "./Sidebar";
import { MobileBottomNav } from "./MobileBottomNav";
import { Logo } from "./Logo";
import { buttonVariants } from "@/components/ui/Button";

export function PublicShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>
      <DemoModeNotice />
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const curriculumSummary = getPythonCurriculumSummary();
  const sidebarCounts = {
    lessonsCount: curriculumSummary.availableLessons,
    modulesCount: curriculumSummary.totalModules,
    questionsCount: ALL_PRACTICE_QUESTIONS.length,
    projectsCount: GUIDED_PROJECTS.length,
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>
      <DemoModeNotice />
      <div className="flex flex-1">
        <Sidebar counts={sidebarCounts} />
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex h-14 items-center justify-between border-b border-border bg-background-secondary/70 px-4 md:hidden">
            <Logo />
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Link href="/login" className={buttonVariants("outline", "sm")}>
                Login
              </Link>
            </div>
          </header>
          <main id="main-content" className="flex-1 px-4 py-6 pb-24 sm:px-6 md:px-8 md:pb-8">
            <div className="mx-auto max-w-6xl">{children}</div>
          </main>
        </div>
      </div>
      <MobileBottomNav />
    </div>
  );
}
