import { portfolioResponse } from "@/lib/showcase/page";

export const dynamic = "force-dynamic";

export function GET() {
  return portfolioResponse();
}
