"use server";
import { auth } from "@clerk/nextjs/server";
import { and, eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { db } from "@/db";
import * as t from "@/db/schema";

export async function completeLesson(form: FormData) {
  const { userId } = await auth.protect();
  const subtopic = String(form.get("lesson"));
  const [lesson] = await db.select().from(t.subtopics).where(eq(t.subtopics.id, subtopic));
  if (lesson?.status !== "published") return;
  await db.insert(t.lessonDone).values({ userId, subtopic }).onConflictDoNothing();
  redirect(`/topics/${lesson.topic}`);
}

const clean = (s: string) => s.trim().toLowerCase().replace(/\s+/g, " ");

export async function submitTest(form: FormData) {
  const { userId } = await auth.protect();
  const test = String(form.get("test"));
  const questions = await db.select().from(t.testQuestions).where(and(eq(t.testQuestions.test, test), eq(t.testQuestions.status, "published")));
  const [row] = await db.select().from(t.tests).where(eq(t.tests.id, test));
  if (!row || !questions.length) return;
  const answers: Record<string, string> = {};
  let score = 0, total = 0;
  for (const q of questions) {
    answers[q.id] = String(form.get(q.id) ?? "").slice(0, 500);
    total += q.marks;
    if (clean(answers[q.id]) === clean(q.answer)) score += q.marks;
  }
  const [a] = await db.insert(t.attempts).values({ userId, test, answers, score, total }).returning();
  redirect(`/topics/${row.topic}/test?attempt=${a.id}`);
}
