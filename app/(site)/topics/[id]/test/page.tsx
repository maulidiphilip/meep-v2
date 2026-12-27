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
  const questions = await db.select().from(t.testQuestions).where(and(eq(t.testQuestions.test, test.id), eq(t.testQuestions.status, "published")));
  if (!questions.length) return <Page title="Topic test"><p>No test for this topic yet.</p></Page>;
  const [result] = attempt
    ? await db.select().from(t.attempts).where(and(eq(t.attempts.id, attempt), eq(t.attempts.userId, userId), eq(t.attempts.test, test.id)))
    : [];

  if (result) return (
    <Page title={`You scored ${result.score} of ${result.total}`}>
      {questions.map((q) => {
        const right = result.answers[q.id]?.trim().toLowerCase() === q.answer.toLowerCase();
        return (
          <div key={q.id} className={`${card} border-l-8 ${right ? "border-l-green-600" : "border-l-red-500"}`}>
            <p className="font-semibold">{q.question}</p>
            <p>{right ? "Correct" : "Not correct"}. You answered: {result.answers[q.id] || "nothing"}</p>
            {!right && <p>Answer: {q.answer}</p>}
            {q.explanation && <p className="mt-2 text-stone-600">{q.explanation}</p>}
          </div>
        );
      })}
      <div className="flex gap-4"><Link href={`/topics/${id}/test`} className={button}>Try again</Link><Link href={`/topics/${id}`} className="py-3 underline">Review lessons</Link></div>
    </Page>
  );

  return (
    <Page title={test.name ?? "Topic test"}>
      <form action={submitTest} className="space-y-4">
        <input type="hidden" name="test" value={test.id} />
        {questions.map((q) => (
          <fieldset key={q.id} className={card}>
            <legend className="sr-only">{q.question}</legend>
            <p className="mb-2 font-semibold">{q.question}</p>
            {q.options ? q.options.map((o) => (
              <label key={o} className="mb-2 flex gap-3 rounded-xl border border-stone-200 p-3 has-checked:border-emerald-700 has-checked:bg-emerald-100">
                <input type="radio" name={q.id} value={o} required />{o}
              </label>
            )) : <input name={q.id} aria-label={q.question ?? "Answer"} required autoComplete="off" className="w-full rounded-lg border border-stone-300 p-3" />}
          </fieldset>
        ))}
        <button className={button}>Submit test</button>
      </form>
    </Page>
  );
}
