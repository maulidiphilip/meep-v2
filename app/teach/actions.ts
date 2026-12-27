"use server";
import { eq } from "drizzle-orm";
import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/db";
import * as t from "@/db/schema";
import { getRole, requireRole } from "@/lib/roles";
import { own } from "@/lib/own";

const text = z.string().trim().min(1).max(3000);
const read = (f: FormData, k: string) => text.parse(f.get(k));
const lines = (f: FormData, k: string) => String(f.get(k) ?? "").split("\n").map((s) => s.trim()).filter(Boolean);

export async function addSubject(f: FormData) {
  await requireRole("admin");
  await db.insert(t.subjects).values({ class: read(f, "class"), name: read(f, "name") });
  refresh();
}

export async function addTopic(f: FormData) {
  await requireRole("admin");
  const [subject] = await db.select().from(t.subjects).where(eq(t.subjects.id, read(f, "subject")));
  if (!subject) return;
  await db.insert(t.topics).values({ subject: subject.id, class: subject.class, name: read(f, "name"), number: z.coerce.number().int().positive().parse(f.get("number")) });
  refresh();
}

export async function addLesson(f: FormData) {
  const me = await requireRole("teacher", "admin");
  const [row] = await db.insert(t.subtopics).values({ authorId: me, status: "draft", topic: read(f, "topic"), subtopic_name: read(f, "name") }).returning();
  redirect(`/teach/lessons/${row.id}`);
}

export async function saveLesson(f: FormData) {
  const id = read(f, "id");
  await own(id);
  const options = lines(f, "options");
  const q = String(f.get("q") ?? "").trim();
  const answer = String(f.get("answer") ?? "").trim();
  if (q && !options.includes(answer)) throw new Error("The practice answer must match one of the options.");
  await db.update(t.subtopics).set({
    subtopic_name: read(f, "name"), status: "draft", feedback: null,
    objective: String(f.get("objective")), example: String(f.get("example")), mistake: String(f.get("mistake")),
    checks: [...(q ? [{ q, options, answer, why: String(f.get("why")) }] : []), ...((await db.select().from(t.subtopics).where(eq(t.subtopics.id, id)))[0]?.checks?.slice(1) ?? [])],
  }).where(eq(t.subtopics.id, id));

  await db.delete(t.introNotes).where(eq(t.introNotes.subtopic, id));
  await db.insert(t.introNotes).values({ subtopic: id, paragraph1: String(f.get("notes")) });

  const youtube = String(f.get("video") ?? "").match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/)?.[1];
  await db.delete(t.videos).where(eq(t.videos.subtopic, id));
  if (youtube) await db.insert(t.videos).values({ subtopic: id, video_url: `https://www.youtube.com/embed/${youtube}` });
  redirect(`/teach/lessons/${id}`);
}

export async function addQuestion(f: FormData) {
  const me = await requireRole("teacher", "admin");
  const status = (await getRole()) === "admin" ? "published" : "review";
  const topic = read(f, "topic");
  const options = lines(f, "options");
  const answer = read(f, "answer");
  if (options.length < 2 || !options.includes(answer)) throw new Error("Give at least two options, including the answer.");
  let [test] = await db.select().from(t.tests).where(eq(t.tests.topic, topic));
  if (!test) {
    const [row] = await db.select().from(t.topics).where(eq(t.topics.id, topic));
    [test] = await db.insert(t.tests).values({ topic, name: `${row.name} test` }).returning();
  }
  await db.insert(t.testQuestions).values({ test: test.id, question: read(f, "question"), options, answer, status, authorId: me, explanation: String(f.get("explanation")), marks: 1 });
  refresh();
}

export async function submitLesson(f: FormData) {
  const id = read(f, "id");
  await own(id);
  await db.update(t.subtopics).set({ status: "review", feedback: null }).where(eq(t.subtopics.id, id));
  redirect("/teach");
}

export async function deleteLesson(f: FormData) {
  const id = read(f, "id");
  await own(id);
  await db.delete(t.subtopics).where(eq(t.subtopics.id, id));
  redirect("/teach");
}
