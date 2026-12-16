"use client";

import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "./ThemeProvider";

export interface ThemeToggleProps {
  showLabel?: boolean;
  className?: string;
}

export function ThemeToggle({
  showLabel = false,
  className,
}: ThemeToggleProps) {
  const { theme, mounted, toggleTheme } = useTheme();
  const isLight = mounted && theme === "light";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      title={isLight ? "Switch to Dark Mode" : "Switch to Light Mode"}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-card text-text-secondary transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-primary/45 hover:text-text-primary hover:shadow-sm active:translate-y-0 cursor-pointer",
        showLabel ? "h-9 px-3 text-xs font-medium" : "h-9 w-9",
        className
      )}
    >
      {isLight ? (
        <Moon className="h-4 w-4 text-accent-primary" aria-hidden="true" />
      ) : (
        <Sun className="h-4 w-4 text-warning" aria-hidden="true" />
      )}
      {showLabel ? (
        <span>{isLight ? "Light Mode" : "Dark Mode"}</span>
      ) : null}
    </button>
  );
}
