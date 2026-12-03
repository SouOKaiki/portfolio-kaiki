import { PortfolioManager } from "@/components/admin/PortfolioEditor";
import { getRawPortfolio } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function PortfolioAdminPage() {
  const items = await getRawPortfolio();
  return <PortfolioManager initial={items} />;
}
