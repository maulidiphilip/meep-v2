import { auth } from "@clerk/nextjs/server";
import { asc, eq } from "drizzle-orm";
import Link from "next/link";
import Written from "@/components/Written";
import { db } from "@/db";
import * as t from "@/db/schema";
import { Page } from "@/lib/ui";

export default async function WrittenPractice({ params }: { params: Promise<{ id: string }> }) {
  await auth.protect();
  const { id } = await params;
  const rows = await db.select().from(t.writtenQuestions).where(eq(t.writtenQuestions.topic, id)).orderBy(asc(t.writtenQuestions.id));
  return (
    <Page title="Written practice">
      <Link href={`/topics/${id}`} className="underline">Back to topic</Link>
      <p>Answer first, then check. Marks here are your own estimate and are not saved.</p>
      {rows.length === 0 && <p>No written questions for this topic yet.</p>}
      {rows.map((q) => <Written key={q.id} question={q.question} marks={q.marks} points={q.points} />)}
    </Page>
  );
}
