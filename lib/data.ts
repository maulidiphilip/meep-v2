import "server-only";
import { auth } from "@clerk/nextjs/server";
import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import * as t from "@/db/schema";

// All lessons in order, flagged with what this student has finished.
export async function getCourse() {
  const { userId } = await auth.protect();
  const [subjects, topics, lessons, done, classes] = await Promise.all([
    db.select().from(t.subjects).orderBy(asc(t.subjects.name)),
    db.select().from(t.topics).orderBy(asc(t.topics.number)),
    db.select().from(t.subtopics).where(eq(t.subtopics.status, "published")).orderBy(asc(t.subtopics.id)),
    db.select().from(t.lessonDone).where(eq(t.lessonDone.userId, userId)),
    db.select().from(t.classes).orderBy(asc(t.classes.name)),
  ]);
  const finished = new Set(done.map((d) => d.subtopic));
  const all = topics.flatMap((topic) => lessons.filter((l) => l.topic === topic.id)
    .map((l) => ({ ...l, done: finished.has(l.id), subject: topic.subject })));
  return { userId, subjects, topics, lessons: all, classes };
}
