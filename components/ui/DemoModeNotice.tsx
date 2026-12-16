import { Info } from "lucide-react";
import { isSupabaseConfigured } from "@/lib/env";
import { cn } from "@/lib/utils";

export interface DemoModeNoticeProps {
  className?: string;
}

/**
 * Shown when Supabase credentials are not configured so users always know
 * authentication and cloud persistence are disabled in Demo Mode.
 */
export function DemoModeNotice({ className }: DemoModeNoticeProps) {
  if (isSupabaseConfigured()) {
    return null;
  }

  return (
    <div
      role="note"
      className={cn(
        "border-b border-warning/25 bg-warning/10 px-4 py-2 text-xs text-text-primary",
        className
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-2">
        <Info className="h-3.5 w-3.5 shrink-0 text-warning" aria-hidden="true" />
        <p>
          <span className="font-semibold text-warning">Demo Mode:</span>{" "}
          Supabase environment variables are not configured yet. You can explore
          the app freely, but login and progress persistence are not active.
        </p>
      </div>
    </div>
  );
}
