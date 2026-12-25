import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Identifies the running build. Packaging writes the receipt beside the server. */
export async function GET() {
  try {
    const receipt = await readFile(join(process.cwd(), "release.json"), "utf8");
    return new Response(receipt, { headers: { "Content-Type": "application/json" } });
  } catch {
    return Response.json({ error: "No packaged release" }, { status: 404 });
  }
}
