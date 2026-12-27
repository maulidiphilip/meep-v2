"use server";
import { eq } from "drizzle-orm";
import { refresh } from "next/cache";
import { db } from "@/db";
import * as t from "@/db/schema";
import { requireRole } from "@/lib/roles";

export async function decide(f: FormData) {
  await requireRole("admin");
  const id = String(f.get("id"));
  const approve = f.get("decision") === "approve";
  if (f.get("kind") === "resource") {
    await db.update(t.resources).set({ status: approve ? "published" : "rejected" }).where(eq(t.resources.id, id));
  } else if (f.get("kind") === "question") {
    await db.update(t.testQuestions).set({ status: approve ? "published" : "rejected" }).where(eq(t.testQuestions.id, id));
  } else {
    await db.update(t.subtopics).set({ status: approve ? "published" : "draft", feedback: approve ? null : String(f.get("feedback")).slice(0, 500) }).where(eq(t.subtopics.id, id));
  }
  refresh();
}
