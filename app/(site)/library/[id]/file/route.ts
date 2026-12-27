import { readFile } from "node:fs/promises";
import { auth } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { resources } from "@/db/schema";
import { getRole } from "@/lib/roles";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { userId } = await auth.protect();
  const [r] = await db.select().from(resources).where(eq(resources.id, (await params).id));
  const allowed = r && (r.status === "published" || r.authorId === userId || (await getRole()) === "admin");
  if (!allowed || !r.file) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(await readFile(`uploads/${r.file}`)), {
    headers: { "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="resource.pdf"`, "X-Content-Type-Options": "nosniff" },
  });
}
