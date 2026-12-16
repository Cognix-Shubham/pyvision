"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, KeyRound, Loader2 } from "lucide-react";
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
  validatePassword,
} from "@/lib/supabase";

export default function ResetPasswordPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { isDemoMode } = useAuth();

  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMessage(null);

    const passErr = validatePassword(password);
    if (passErr) {
      setErrorMessage(passErr);
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setErrorMessage("Demo Mode is active.");
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) {
        setErrorMessage(formatAuthError(error.message));
        return;
      }

      toast({ title: "Password updated successfully!", variant: "success" });
      router.push("/dashboard");
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6 sm:py-16">
      <Card className="border-border-strong">
        <CardHeader>
          <Badge variant="secondary" className="w-fit">
            Update Password
          </Badge>
          <CardTitle className="mt-3 text-2xl">Choose a New Password</CardTitle>
          <CardDescription>
            Enter a new password for your PyVision account.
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
                htmlFor="new-password"
                className="block text-xs font-medium text-text-secondary"
              >
                New Password (minimum 6 characters)
              </label>
              <input
                id="new-password"
                type="password"
                autoComplete="new-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isDemoMode || submitting}
                className="mt-1.5 h-10 w-full rounded-lg border border-border-strong bg-background-secondary px-3 text-sm text-text-primary disabled:opacity-50"
              />
            </div>

            <div>
              <label
                htmlFor="confirm-new-password"
                className="block text-xs font-medium text-text-secondary"
              >
                Confirm New Password
              </label>
              <input
                id="confirm-new-password"
                type="password"
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={isDemoMode || submitting}
                className="mt-1.5 h-10 w-full rounded-lg border border-border-strong bg-background-secondary px-3 text-sm text-text-primary disabled:opacity-50"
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
                  Updating...
                </>
              ) : (
                <>
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                  Save New Password
                </>
              )}
            </Button>
          </form>

          <p className="border-t border-border pt-4 text-center text-xs text-text-secondary">
            <Link href="/login" className="text-accent-secondary hover:underline">
              Return to login
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
