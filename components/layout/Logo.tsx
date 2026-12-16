import Link from "next/link";
import { Code2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface LogoProps {
  href?: string;
  className?: string;
  subtitle?: string;
}

export function Logo({ href = "/", className, subtitle }: LogoProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group/logo inline-flex items-center gap-2.5 font-semibold tracking-tight text-text-primary",
        className
      )}
    >
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent-primary to-accent-secondary text-white shadow-[0_6px_18px_-4px_rgba(139,92,246,0.55)] ring-1 ring-white/15 transition-transform duration-200 group-hover/logo:scale-105">
        <Code2 className="h-4.5 w-4.5" aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-base font-bold tracking-tight">
          <span>Py</span>
          <span className="bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
            Vision
          </span>
        </span>
        {subtitle ? (
          <span className="mt-1 text-[10px] font-medium tracking-wide text-text-secondary">
            {subtitle}
          </span>
        ) : null}
      </span>
    </Link>
  );
}
