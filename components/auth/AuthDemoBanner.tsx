import Link from "next/link";
import { AlertTriangle } from "lucide-react";

export function AuthDemoBanner() {
  return (
    <div
      role="note"
      className="rounded-xl border border-warning/35 bg-warning/10 p-3.5 text-xs leading-relaxed text-text-primary"
    >
      <div className="flex items-start gap-2.5">
        <AlertTriangle
          className="mt-0.5 h-4 w-4 shrink-0 text-warning"
          aria-hidden="true"
        />
        <div>
          <p className="font-semibold text-warning">
            Demo Mode Active (Supabase Not Configured)
          </p>
          <p className="mt-1 text-text-secondary">
            Authentication and cloud persistence are disabled because{" "}
            <code className="font-mono text-text-primary">
              NEXT_PUBLIC_SUPABASE_URL
            </code>{" "}
            and{" "}
            <code className="font-mono text-text-primary">
              NEXT_PUBLIC_SUPABASE_ANON_KEY
            </code>{" "}
            are missing. You can still use all lessons, visualizers, playground,
            and practice problems as a guest.
          </p>
          <Link
            href="/learn/python"
            className="mt-2 inline-block font-medium text-accent-secondary hover:underline"
          >
            Continue learning in Demo Mode →
          </Link>
        </div>
      </div>
    </div>
  );
}
