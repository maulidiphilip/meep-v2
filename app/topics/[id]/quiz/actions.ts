"use server";

import { auth } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/db";
import { attempts, questions } from "@/db/schema";
import { score } from "@/lib/quiz";

export async function submitQuiz(formData: FormData) {
  const { userId } = await auth.protect();
  const topicId = z.coerce.number().int().positive().parse(formData.get("topicId"));
  const qs = await db.select().from(questions).where(eq(questions.topicId, topicId));
  if (!qs.length) throw new Error("This topic has no quiz.");

  const answers: Record<string, number> = {};
  for (const q of qs) {
    const choice = z.coerce.number().int().min(0).max(q.options.length - 1);
    const raw = formData.get(`q${q.id}`);
    if (raw !== null) answers[q.id] = choice.parse(raw);
  }

  const [attempt] = await db
    .insert(attempts)
    .values({ userId, topicId, answers, score: score(qs, answers), total: qs.length })
    .returning({ id: attempts.id });
  redirect(`/topics/${topicId}/quiz?attempt=${attempt.id}`);
}
