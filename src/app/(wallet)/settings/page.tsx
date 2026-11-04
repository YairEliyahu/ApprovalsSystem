import { SettingsBoard } from "@/components/settings-board";
import { currentUser } from "@/lib/session";

export default async function SettingsPage() {
  const user = await currentUser();
  return <SettingsBoard days={user?.defaultReminderLeadDays ?? 30} />;
}
