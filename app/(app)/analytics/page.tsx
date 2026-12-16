import { ProtectedRouteGate } from "@/components/auth/ProtectedRouteGate";
import { AnalyticsView } from "@/components/dashboard/AnalyticsView";
import { getDashboardSnapshot } from "@/lib/progress/server";

export const metadata = { title: "Learning Analytics" };
export const dynamic = "force-dynamic";

async function AnalyticsDataSection() {
  const snapshot = await getDashboardSnapshot();
  return <AnalyticsView snapshot={snapshot} />;
}

export default function AnalyticsPage() {
  return (
    <ProtectedRouteGate
      title="Learning Analytics"
      description="Inspect your topic mastery, module completion ratios, difficulty distribution, and XP milestones."
      routePath="/analytics"
    >
      {() => <AnalyticsDataSection />}
    </ProtectedRouteGate>
  );
}
