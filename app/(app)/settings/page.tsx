import { ProtectedRouteGate } from "@/components/auth/ProtectedRouteGate";
import { SettingsClient } from "@/components/settings/SettingsClient";
import { getServerUserSettings } from "@/lib/supabase/settings";

export const metadata = { title: "Settings" };
export const dynamic = "force-dynamic";

async function SettingsDataSection() {
  const initial = await getServerUserSettings();
  return <SettingsClient initial={initial} />;
}

export default function SettingsPage() {
  return (
    <ProtectedRouteGate
      title="Account & Learning Settings"
      description="Language preference, notification flags, theme, and account settings."
      routePath="/settings"
    >
      {() => <SettingsDataSection />}
    </ProtectedRouteGate>
  );
}
