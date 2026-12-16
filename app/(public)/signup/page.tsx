"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, Loader2, UserPlus } from "lucide-react";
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
import { useToast } from "@/components/ui/Toast";
import {
  createSupabaseBrowserClient,
  formatAuthError,
  useAuth,
  validateEmail,
  validateFullName,
  validatePassword,
} from "@/lib/supabase";

export default function SignupPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { isDemoMode, refreshSession } = useAuth();

  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [verificationSent, setVerificationSent] = React.useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMessage(null);

    const nameErr = validateFullName(fullName);
    if (nameErr) {
      setErrorMessage(nameErr);
      return;
    }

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
        "Demo Mode is active: configure Supabase environment variables to sign up."
      );
      return;
    }

    setSubmitting(true);
    try {
      const origin = window.location.origin;
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: fullName.trim(),
          },
          emailRedirectTo: `${origin}/auth/callback?next=/dashboard`,
        },
      });

      if (error) {
        setErrorMessage(formatAuthError(error.message));
        return;
      }

      if (data.session) {
        await refreshSession();
        toast({ title: "Account created! Welcome to PyVision.", variant: "success" });
        router.push("/dashboard");
        router.refresh();
      } else {
        setVerificationSent(true);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6 sm:py-16">
      <Card className="border-border-strong">
        <CardHeader>
          <Badge variant="primary" className="w-fit">
            Free Account
          </Badge>
          <CardTitle className="mt-3 text-2xl">
            Create Your PyVision Account
          </CardTitle>
          <CardDescription>
            Track completed lessons, practice submissions, and earned badges
            across devices.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {isDemoMode ? <AuthDemoBanner /> : null}

          {verificationSent ? (
            <div className="space-y-4 rounded-xl border border-success/40 bg-success/10 p-4 text-sm">
              <div className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-success"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-text-primary">
                    Check your email to confirm signup
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                    We sent a verification link to{" "}
                    <strong className="text-text-primary">{email}</strong>. Click
                    the link in your inbox to activate your account.
                  </p>
                </div>
              </div>
              <Link href="/login" className={buttonVariants("outline", "sm", "w-full")}>
                Go to Login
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
                    htmlFor="signup-name"
                    className="block text-xs font-medium text-text-secondary"
                  >
                    Full Name
                  </label>
                  <input
                    id="signup-name"
                    type="text"
                    autoComplete="name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    disabled={isDemoMode || submitting}
                    className="mt-1.5 h-10 w-full rounded-lg border border-border-strong bg-background-secondary px-3 text-sm text-text-primary placeholder:text-text-secondary/60 disabled:opacity-50"
                  />
                </div>

                <div>
                  <label
                    htmlFor="signup-email"
                    className="block text-xs font-medium text-text-secondary"
                  >
                    Email Address
                  </label>
                  <input
                    id="signup-email"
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
                  <label
                    htmlFor="signup-password"
                    className="block text-xs font-medium text-text-secondary"
                  >
                    Password (minimum 6 characters)
                  </label>
                  <input
                    id="signup-password"
                    type="password"
                    autoComplete="new-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a strong password"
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
                      Creating account...
                    </>
                  ) : (
                    <>
                      <UserPlus className="h-4 w-4" aria-hidden="true" />
                      Create Account
                    </>
                  )}
                </Button>
              </form>
            </>
          )}

          <p className="border-t border-border pt-4 text-center text-xs text-text-secondary">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-accent-primary hover:underline"
            >
              Log in
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
