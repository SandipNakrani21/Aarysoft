import snapshot from "@/data/website-validation-2026-12-20.json";

export const dynamic = "force-static";

export function GET() {
  return Response.json(snapshot);
}
