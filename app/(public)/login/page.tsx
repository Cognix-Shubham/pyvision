"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, Loader2, LogIn } from "lucide-react";
import { AuthDemoBanner } from "@/components/auth/AuthDemoBanner";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { useToast } from "@/components/ui/Toast";
import {
  createSupabaseBrowserClient,
  formatAuthError,
  useAuth,
  validateEmail,
  validatePassword,
} from "@/lib/supabase";

function getSafeRedirect(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) {
    return "/dashboard";
  }
  return raw;
}

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const { isDemoMode, refreshSession } = useAuth();

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(
    searchParams.get("error") === "auth_callback_failed"
      ? "Authentication link expired or could not be verified. Please try logging in or requesting a new link."
      : null
  );

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMessage(null);

    const emailErr = validateEmail(email);
    if (emailErr) {
      setErrorMessage(emailErr);
      return;
    }

    const passErr = validatePassword(password);
    if (passErr) {
      setErrorMessage(passErr);
      return;
    }

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setErrorMessage(
        "Demo Mode is active: configure Supabase environment variables to log in."
      );
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setErrorMessage(formatAuthError(error.message));
        return;
      }

      await refreshSession();
      toast({ title: "Welcome back to PyVision!", variant: "success" });
      router.push(getSafeRedirect(searchParams.get("next")));
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6 sm:py-16">
      <Card className="border-border-strong">
        <CardHeader>
          <Badge variant="primary" className="w-fit">
            Student Account
          </Badge>
          <CardTitle className="mt-3 text-2xl">Log in to PyVision</CardTitle>
          <CardDescription>
            Sign in to save your lesson progress, practice submissions, and
            earned badges.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {isDemoMode ? <AuthDemoBanner /> : null}

          {errorMessage ? (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-lg border border-error/40 bg-error/10 p-3 text-xs text-error"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          ) : null}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-medium text-text-secondary"
              >
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                disabled={isDemoMode || submitting}
                className="mt-1.5 h-10 w-full rounded-lg border border-border-strong bg-background-secondary px-3 text-sm text-text-primary placeholder:text-text-secondary/60 disabled:opacity-50"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="login-password"
                  className="block text-xs font-medium text-text-secondary"
                >
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs text-accent-secondary hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                disabled={isDemoMode || submitting}
                className="mt-1.5 h-10 w-full rounded-lg border border-border-strong bg-background-secondary px-3 text-sm text-text-primary placeholder:text-text-secondary/60 disabled:opacity-50"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="md"
              className="w-full"
              disabled={isDemoMode || submitting}
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Signing in...
                </>
              ) : (
                <>
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  Log In
                </>
              )}
            </Button>
          </form>

          <p className="border-t border-border pt-4 text-center text-xs text-text-secondary">
            New to PyVision?{" "}
            <Link
              href="/signup"
              className="font-medium text-accent-primary hover:underline"
            >
              Create a free account
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default function LoginPage() {
  return (
    <React.Suspense
      fallback={
        <div className="mx-auto max-w-md px-4 py-16 text-center text-sm text-text-secondary">
          Loading login form...
        </div>
      }
    >
      <LoginFormContent />
    </React.Suspense>
  );
}
