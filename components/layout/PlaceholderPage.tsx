import Link from "next/link";
import { Lock } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { buttonVariants } from "@/components/ui/Button";

export interface PlaceholderPageProps {
  title: string;
  description: string;
  phaseLabel: string;
  isProtected?: boolean;
  links?: Array<{ href: string; label: string; primary?: boolean }>;
}

export function PlaceholderPage({
  title,
  description,
  phaseLabel,
  isProtected = false,
  links = [
    { href: "/", label: "Home" },
    { href: "/courses/python", label: "Python Course" },
    { href: "/learn/python", label: "Learn Workspace", primary: true },
  ],
}: PlaceholderPageProps) {
  return (
    <div className="mx-auto max-w-3xl py-8 px-4 sm:px-6">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Badge variant="primary">{phaseLabel}</Badge>
        {isProtected ? <Badge variant="warning">Protected Route</Badge> : null}
      </div>

      <h1 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
        {title}
      </h1>
      <p className="mt-2 text-sm text-text-secondary sm:text-base">
        {description}
      </p>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Phase 0 Placeholder</CardTitle>
          <CardDescription>
            This route is wired into the PyVision layout and navigation. Full
            functionality for this page is scheduled to be built in {phaseLabel}.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isProtected ? (
            <div className="flex items-start gap-3 rounded-lg border border-border-strong bg-background-secondary/80 p-4">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
              <div className="text-sm text-text-secondary">
                <p className="font-medium text-text-primary">
                  Sign in required for personal progress
                </p>
                <p className="mt-1">
                  Guests can explore public lessons and the playground, while
                  saving progress and achievements requires an account (Supabase
                  Auth will be connected in Phase 6).
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link href="/login" className={buttonVariants("primary", "sm")}>
                    Login
                  </Link>
                  <Link href="/signup" className={buttonVariants("outline", "sm")}>
                    Sign Up
                  </Link>
                </div>
              </div>
            </div>
          ) : null}

          <div className="flex flex-wrap gap-2.5 pt-1">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={buttonVariants(
                  item.primary ? "primary" : "outline",
                  "sm"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
