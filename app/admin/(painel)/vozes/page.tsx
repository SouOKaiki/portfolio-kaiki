import { VoicesManager } from "@/components/admin/VoicesEditor";
import { getRawVoices } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function VozesAdminPage() {
  const items = await getRawVoices();
  return <VoicesManager initial={items} />;
}
