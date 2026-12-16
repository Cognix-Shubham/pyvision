"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, LogOut, Menu, User, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme";
import { Button, buttonVariants } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { useAuth } from "@/lib/supabase";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

const PUBLIC_NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/practice", label: "Practice" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();
  const { user, profile, signOut, isDemoMode } = useAuth();

  const [openForPathname, setOpenForPathname] = React.useState<string | null>(null);
  const mobileOpen = openForPathname === pathname;

  const toggleMobileMenu = () => {
    setOpenForPathname((prev) => (prev === pathname ? null : pathname));
  };

  const closeMobileMenu = React.useCallback(() => {
    setOpenForPathname(null);
  }, []);

  React.useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMobileMenu();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, closeMobileMenu]);

  const handleLogout = async () => {
    await signOut();
    closeMobileMenu();
    toast({ title: "Logged out successfully", variant: "info" });
    router.refresh();
  };

  const displayName =
    profile?.full_name ||
    (user?.user_metadata?.full_name as string | undefined) ||
    user?.email ||
    "Student";

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Logo />

        <nav aria-label="Main navigation" className="hidden items-center gap-1.5 md:flex">
          {PUBLIC_NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group/nav relative rounded-lg px-3.5 py-2 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-card/90 text-text-primary shadow-xs"
                    : "text-text-secondary hover:bg-card/70 hover:text-text-primary"
                )}
              >
                <span className="relative z-10">{item.label}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-3 bottom-1 h-0.5 origin-center rounded-full bg-gradient-to-r from-accent-secondary to-accent-primary transition-transform duration-200 ease-out",
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover/nav:scale-x-100"
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <ThemeToggle />
          {!isDemoMode && user ? (
            <>
              <Link
                href="/dashboard"
                className={buttonVariants(
                  "outline",
                  "sm",
                  "transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-primary/50 hover:shadow-[0_6px_18px_-6px_rgba(139,92,246,0.4)] active:translate-y-0"
                )}
              >
                <User className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="max-w-[140px] truncate">{displayName}</span>
              </Link>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:bg-card active:translate-y-0"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className={buttonVariants(
                  "ghost",
                  "sm",
                  "border border-transparent transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:bg-card hover:text-text-primary active:translate-y-0"
                )}
              >
                Login
              </Link>
              <Link
                href="/learn/python"
                className={buttonVariants(
                  "primary",
                  "sm",
                  "group/cta relative overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-6px_rgba(139,92,246,0.65)] active:translate-y-0"
                )}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-500 ease-out group-hover/cta:translate-x-[350%]"
                />
                <span className="relative z-10">Start Learning Free</span>
                <ArrowRight
                  className="relative z-10 h-3.5 w-3.5 transition-transform duration-200 group-hover/cta:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={toggleMobileMenu}
            aria-expanded={mobileOpen}
            aria-controls="public-mobile-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-text-primary cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div
          id="public-mobile-menu"
          className="border-t border-border bg-background-secondary px-4 py-4 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {PUBLIC_NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMobileMenu}
                  className={cn(
                    "rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-card text-text-primary"
                      : "text-text-secondary hover:bg-card hover:pl-4 hover:text-text-primary"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
            {!isDemoMode && user ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={closeMobileMenu}
                  className={buttonVariants("outline", "md", "w-full")}
                >
                  <User className="h-4 w-4" aria-hidden="true" />
                  {displayName}
                </Link>
                <Button
                  variant="ghost"
                  size="md"
                  className="w-full"
                  onClick={handleLogout}
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={closeMobileMenu}
                  className={buttonVariants("outline", "md", "w-full")}
                >
                  Login
                </Link>
                <Link
                  href="/learn/python"
                  onClick={closeMobileMenu}
                  className={buttonVariants("primary", "md", "w-full")}
                >
                  Start Learning Free
                </Link>
              </>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
