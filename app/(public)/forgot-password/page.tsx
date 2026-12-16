"use client";

import * as React from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Loader2, Mail } from "lucide-react";
import { AuthDemoBanner } from "@/components/auth/AuthDemoBanner";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonVariants } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import {
  createSupabaseBrowserClient,
  formatAuthError,
  useAuth,
  validateEmail,
} from "@/lib/supabase";

export default function ForgotPasswordPage() {
  const { isDemoMode } = useAuth();
  const [email, setEmail] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [sent, setSent] = React.useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMessage(null);

    const emailErr = validateEmail(email);
    if (emailErr) {
      setErrorMessage(emailErr);
      return;
    }

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setErrorMessage(
        "Demo Mode is active: password reset requires a connected Supabase project."
      );
      return;
    }

    setSubmitting(true);
    try {
      const origin = window.location.origin;
      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        {
          redirectTo: `${origin}/auth/callback?next=/reset-password`,
        }
      );

      if (error) {
        setErrorMessage(formatAuthError(error.message));
        return;
      }

      setSent(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6 sm:py-16">
      <Card className="border-border-strong">
        <CardHeader>
          <Badge variant="secondary" className="w-fit">
            Password Recovery
          </Badge>
          <CardTitle className="mt-3 text-2xl">Reset Your Password</CardTitle>
          <CardDescription>
            Enter the email tied to your PyVision account and we will send a
            password reset link.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {isDemoMode ? <AuthDemoBanner /> : null}

          {sent ? (
            <div className="space-y-4 rounded-xl border border-success/40 bg-success/10 p-4 text-sm">
              <div className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-success"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-text-primary">
                    Reset link sent
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                    If an account exists for{" "}
                    <strong className="text-text-primary">{email}</strong>, a
                    password reset email is on its way.
                  </p>
                </div>
              </div>
              <Link href="/login" className={buttonVariants("outline", "sm", "w-full")}>
                Back to Login
              </Link>
            </div>
          ) : (
            <>
              {errorMessage ? (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-lg border border-error/40 bg-error/10 p-3 text-xs text-error"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{errorMessage}</span>
                </div>
              ) : null}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="forgot-email"
                    className="block text-xs font-medium text-text-secondary"
                  >
                    Email Address
                  </label>
                  <input
                    id="forgot-email"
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
                      Sending reset link...
                    </>
                  ) : (
                    <>
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Send Reset Link
                    </>
                  )}
                </Button>
              </form>
            </>
          )}

          <p className="border-t border-border pt-4 text-center text-xs text-text-secondary">
            Remembered your password?{" "}
            <Link
              href="/login"
              className="font-medium text-accent-primary hover:underline"
            >
              Back to login
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
