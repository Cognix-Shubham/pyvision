import Link from "next/link";
import { AlertTriangle, BookOpen, Lock, LogIn, UserPlus } from "lucide-react";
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
  getServerAuthContext,
  type UserProfileSummary,
} from "@/lib/supabase/server";

export interface ProtectedRouteGateProps {
  title: string;
  description: string;
  routePath: string;
  children: (context: {
    isDemoMode: boolean;
    email: string | null;
    profile: UserProfileSummary | null;
  }) => React.ReactNode;
}

export async function ProtectedRouteGate({
  title,
  description,
  routePath,
  children,
}: ProtectedRouteGateProps) {
  const { isDemoMode, user, profile } = await getServerAuthContext();

  // Guest user when Supabase IS configured -> show clear login/signup prompt
  if (!isDemoMode && !user) {
    const encodedNext = encodeURIComponent(routePath);
    return (
      <div className="mx-auto max-w-2xl py-8">
        <Badge variant="warning">
          <Lock className="h-3 w-3" aria-hidden="true" />
          Sign In Required
        </Badge>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
          {title}
        </h1>
        <p className="mt-2 text-sm text-text-secondary sm:text-base">
          {description}
        </p>

        <Card className="mt-6 border-border-strong">
          <CardHeader>
            <CardTitle className="text-lg">
              Log in or create a free account to continue
            </CardTitle>
            <CardDescription>
              Your lessons, playground, and practice problems remain accessible to
              guests, while personal progress and account pages require signing
              in.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Link
              href={`/login?next=${encodedNext}`}
              className={buttonVariants("primary", "md")}
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              Log In
            </Link>
            <Link href="/signup" className={buttonVariants("outline", "md")}>
              <UserPlus className="h-4 w-4" aria-hidden="true" />
              Create Free Account
            </Link>
            <Link href="/learn/python" className={buttonVariants("ghost", "md")}>
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Explore Lessons as Guest
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {isDemoMode ? (
        <div
          role="note"
          className="rounded-xl border border-warning/35 bg-warning/10 p-4 text-xs leading-relaxed text-text-primary"
        >
          <div className="flex items-start gap-2.5">
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-warning"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-warning">
                Demo Mode — Progress Is Not Persisted
              </p>
              <p className="mt-1 text-text-secondary">
                Supabase environment variables are not configured. You are
                viewing this page in Demo Mode; no account session, submissions,
                or progress are being saved to a database.
              </p>
            </div>
          </div>
        </div>
      ) : null}

      {children({
        isDemoMode,
        email: user?.email ?? null,
        profile,
      })}
    </div>
  );
}
