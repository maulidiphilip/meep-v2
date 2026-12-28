import { auth } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { resources } from "@/db/schema";
import { canDownload } from "@/lib/permissions";
import { getRole } from "@/lib/roles";
import { openFile } from "@/lib/storage";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { userId } = await auth.protect();
  const [r] = await db.select().from(resources).where(eq(resources.id, (await params).id));
  if (!r?.file || !canDownload(await getRole(), userId, r)) return new Response("Not found", { status: 404 });
  const body = await openFile(r.file);
  if (!body) return new Response("Not found", { status: 404 });
  return new Response(body, {
    headers: { "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="resource.pdf"`, "X-Content-Type-Options": "nosniff" },
  });
}
