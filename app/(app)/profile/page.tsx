import { ProtectedRouteGate } from "@/components/auth/ProtectedRouteGate";
import { ProfileView } from "@/components/profile/ProfileView";
import { getDashboardSnapshot } from "@/lib/progress/server";

export const metadata = { title: "Profile" };
export const dynamic = "force-dynamic";

async function ProfileDataSection() {
  const snapshot = await getDashboardSnapshot();
  return <ProfileView snapshot={snapshot} />;
}

export default function ProfilePage() {
  return (
    <ProtectedRouteGate
      title="Student Profile"
      description="View your name, email, learning level, completed courses, total XP, and earned achievements."
      routePath="/profile"
    >
      {() => <ProfileDataSection />}
    </ProtectedRouteGate>
  );
}
