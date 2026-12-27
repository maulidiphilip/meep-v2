import { eq } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/db";
import * as t from "@/db/schema";
import { requireRole } from "@/lib/roles";
import { Page, button, card } from "@/lib/ui";
import { decide } from "./actions";

function Decide({ id, kind }: { id: string; kind: string }) {
  return (
    <form action={decide} className="mt-3 flex flex-wrap gap-2">
      <input type="hidden" name="id" value={id} /><input type="hidden" name="kind" value={kind} />
      {kind === "lesson" && <input name="feedback" placeholder="Note to teacher if sending back" aria-label="Note to teacher" className="w-full rounded-lg border border-stone-300 p-3" />}
      <button name="decision" value="approve" className={button}>Approve</button>
      <button name="decision" value="reject" className="rounded-xl border border-stone-400 px-5 font-semibold">{kind === "lesson" ? "Send back" : "Reject"}</button>
    </form>
  );
}

export default async function Review() {
  await requireRole("admin");
  const lessons = await db.select().from(t.subtopics).where(eq(t.subtopics.status, "review"));
  const questions = await db.select().from(t.testQuestions).where(eq(t.testQuestions.status, "review"));
  return (
    <Page title="Review queue">
      {!lessons.length && !questions.length && <p>Nothing is waiting.</p>}
      {lessons.map((l) => (
        <div key={l.id} className={card}>
          <h2 className="text-xl">{l.subtopic_name}</h2>
          <Link href={`/teach/lessons/${l.id}`} className="underline">Read the lesson</Link>
          <Decide id={l.id} kind="lesson" />
        </div>
      ))}
      {questions.map((q) => (
        <div key={q.id} className={card}>
          <p className="font-semibold">{q.question}</p>
          <p>Options: {q.options?.join(", ")}. Answer: {q.answer}</p>
          <p className="text-stone-600">{q.explanation}</p>
          <Decide id={q.id} kind="question" />
        </div>
      ))}
    </Page>
  );
}
