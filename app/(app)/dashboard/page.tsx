import { ProtectedRouteGate } from "@/components/auth/ProtectedRouteGate";
import { DashboardView } from "@/components/dashboard";
import { getDashboardSnapshot } from "@/lib/progress/server";

export const metadata = { title: "Dashboard" };
export const dynamic = "force-dynamic";

async function DashboardDataSection() {
  const snapshot = await getDashboardSnapshot();
  return <DashboardView snapshot={snapshot} />;
}

export default function DashboardPage() {
  return (
    <ProtectedRouteGate
      title="Student Dashboard"
      description="View your real learning progress, streaks, XP, badges, and recent activity."
      routePath="/dashboard"
    >
      {() => <DashboardDataSection />}
    </ProtectedRouteGate>
  );
}
