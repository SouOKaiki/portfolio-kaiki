import { ClientsManager } from "@/components/admin/ClientsEditor";
import { getRawClients } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function ClientesAdminPage() {
  const items = await getRawClients();
  return <ClientsManager initial={items} />;
}
