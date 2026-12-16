"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  TerminalSquare,
  Code,
  FolderKanban,
  LayoutDashboard,
} from "lucide-react";
import { cn } from "@/lib/utils";

const MOBILE_NAV_ITEMS = [
  { href: "/learn/python", label: "Learn", icon: BookOpen },
  { href: "/playground", label: "Playground", icon: TerminalSquare },
  { href: "/practice", label: "Practice", icon: Code },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background-secondary/95 backdrop-blur-md md:hidden"
    >
      <div className="grid grid-cols-5">
        {MOBILE_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium transition-colors",
                isActive ? "text-accent-primary" : "text-text-secondary hover:text-text-primary"
              )}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
