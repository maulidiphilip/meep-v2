import "server-only";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { subtopics } from "@/db/schema";
import { canManage } from "./permissions";
import { getRole, requireRole } from "./roles";

export async function own(lessonId: string) {
  const me = await requireRole("teacher", "admin");
  const [lesson] = await db.select().from(subtopics).where(eq(subtopics.id, lessonId));
  if (!lesson || !canManage(await getRole(), me, lesson.authorId)) notFound();
}
