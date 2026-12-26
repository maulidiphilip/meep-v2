import { auth } from "@clerk/nextjs/server";
import { and, eq } from "drizzle-orm";
import Link from "next/link";
import { submitTest } from "@/app/actions";
import { db } from "@/db";
import * as t from "@/db/schema";
import { Page, button, card } from "@/lib/ui";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ attempt?: string }> };

export default async function Test({ params, searchParams }: Props) {
  const { userId } = await auth.protect();
  const { id } = await params;
  const { attempt } = await searchParams;
  const [test] = await db.select().from(t.tests).where(eq(t.tests.topic, id));
  if (!test) return <Page title="Topic test"><p>No test for this topic yet.</p></Page>;
  const questions = await db.select().from(t.testQuestions).where(eq(t.testQuestions.test, test.id));
  const [result] = attempt
    ? await db.select().from(t.attempts).where(and(eq(t.attempts.id, attempt), eq(t.attempts.userId, userId), eq(t.attempts.test, test.id)))
    : [];

  if (result) return (
    <Page title={`You scored ${result.score} of ${result.total}`}>
      {questions.map((q) => (
        <div key={q.id} className={card}>
          <p className="font-semibold">{q.question}</p>
          <p>Your answer: {result.answers[q.id] || "none"}</p>
          <p className="text-emerald-800">Model answer: {q.answer}</p>
        </div>
      ))}
      <div className="flex gap-4"><Link href={`/topics/${id}/test`} className={button}>Try again</Link><Link href={`/topics/${id}`} className="py-3 underline">Review lessons</Link></div>
    </Page>
  );

  return (
    <Page title={test.name ?? "Topic test"}>
      <form action={submitTest} className="space-y-4">
        <input type="hidden" name="test" value={test.id} />
        {questions.map((q) => (
          <label key={q.id} className={`${card} block`}>
            <span className="font-semibold">{q.question}</span>
            <input name={q.id} required autoComplete="off" className="mt-2 w-full rounded-lg border border-stone-300 p-3" />
          </label>
        ))}
        <button className={button}>Submit test</button>
      </form>
    </Page>
  );
}
