import { ProtectedRouteGate } from "@/components/auth/ProtectedRouteGate";
import { AchievementsView } from "@/components/dashboard";
import { getAchievementsSnapshot } from "@/lib/progress/server";

export const metadata = { title: "Achievements" };
export const dynamic = "force-dynamic";

async function AchievementsDataSection() {
  const snapshot = await getAchievementsSnapshot();
  return <AchievementsView snapshot={snapshot} />;
}

export default function AchievementsPage() {
  return (
    <ProtectedRouteGate
      title="Achievements & Badges"
      description="Earned and locked learning badges awarded through protected Supabase functions."
      routePath="/achievements"
    >
      {() => <AchievementsDataSection />}
    </ProtectedRouteGate>
  );
}
