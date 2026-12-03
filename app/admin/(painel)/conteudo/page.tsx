import { SiteContentEditor } from "@/components/admin/SiteContentEditor";
import { getRawSiteContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function ConteudoPage() {
  const content = await getRawSiteContent();
  return <SiteContentEditor initial={content} />;
}
