import { auth } from "@clerk/nextjs/server";
import { and, asc, eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { attempts, questions } from "@/db/schema";
import { submitQuiz } from "./actions";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ attempt?: string }> };

export default async function Quiz({ params, searchParams }: Props) {
  const { userId } = await auth.protect();
  const topicId = Number((await params).id);
  if (!Number.isInteger(topicId)) notFound();
  const qs = await db.select().from(questions).where(eq(questions.topicId, topicId)).orderBy(asc(questions.id));
  if (!qs.length) notFound();

  const attemptId = Number((await searchParams).attempt);
  const result = Number.isInteger(attemptId)
    ? await db.query.attempts.findFirst({
        // the userId check stops students reading each other's results
        where: and(eq(attempts.id, attemptId), eq(attempts.userId, userId), eq(attempts.topicId, topicId)),
      })
    : undefined;

  if (result) {
    return (
      <main className="mx-auto max-w-xl p-6">
        <h1 className="text-2xl font-bold">You scored {result.score} of {result.total}</h1>
        {qs.map((q) => {
          const right = result.answers[q.id] === q.answer;
          return (
            <div key={q.id} className={`mt-4 border-l-4 pl-4 ${right ? "border-emerald-700" : "border-red-600"}`}>
              <p className="font-semibold">{q.prompt}</p>
              <p>{right ? "Correct." : `Not correct. The answer is ${q.options[q.answer]}.`} {q.explanation}</p>
            </div>
          );
        })}
        <div className="mt-6 flex gap-4 underline">
          <Link href={`/topics/${topicId}/quiz`}>Try again</Link>
          <Link href="/subjects">Back to subjects</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-xl p-6">
      <form action={submitQuiz} className="space-y-6">
        <input type="hidden" name="topicId" value={topicId} />
        {qs.map((q) => (
          <fieldset key={q.id}>
            <legend className="mb-2 font-semibold">{q.prompt}</legend>
            {q.options.map((option, i) => (
              <label key={i} className="mb-2 flex gap-3 rounded-lg border border-slate-300 p-3 has-checked:border-emerald-700 has-checked:bg-emerald-50">
                <input type="radio" name={`q${q.id}`} value={i} required className="accent-emerald-700" />
                {option}
              </label>
            ))}
          </fieldset>
        ))}
        <button className="w-full rounded-lg bg-emerald-700 p-3 font-semibold text-white">Check my answers</button>
      </form>
    </main>
  );
}
