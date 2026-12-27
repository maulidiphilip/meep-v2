import "server-only";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { subtopics } from "@/db/schema";
import { getRole, requireRole } from "./roles";

// Teachers may touch only their own lessons. Admins may touch any.
export async function own(lessonId: string) {
  const me = await requireRole("teacher", "admin");
  const [lesson] = await db.select().from(subtopics).where(eq(subtopics.id, lessonId));
  if (!lesson || ((await getRole()) !== "admin" && lesson.authorId !== me)) notFound();
}
