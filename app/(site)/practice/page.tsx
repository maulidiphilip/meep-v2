import { auth } from "@clerk/nextjs/server";
import { and, desc, eq } from "drizzle-orm";
import Link from "next/link";
import Check from "@/components/Check";
import { db } from "@/db";
import * as t from "@/db/schema";
import { review } from "@/lib/mistakes";
import { Page, card } from "@/lib/ui";

export default async function Practice() {
  const { userId } = await auth.protect();
  const attempts = await db.select().from(t.attempts).where(eq(t.attempts.userId, userId)).orderBy(desc(t.attempts.createdAt));
  const questions = await db.select().from(t.testQuestions).where(and(eq(t.testQuestions.status, "published")));
  const tests = await db.select().from(t.tests);
  const { weak, wrong } = review(attempts, questions);
  return (
    <Page title="Practise">
      {!attempts.length && <p>Take a topic test first. Your mistakes will appear here.</p>}
      {attempts.length > 0 && !wrong.length && <p>No mistakes to retry. Well done.</p>}
      {tests.filter((x) => weak.includes(x.id)).map((x) => (
        <Link key={x.id} href={`/topics/${x.topic}`} className={`${card} block border-l-8 border-l-amber-400`}>Needs work: <strong>{x.name}</strong>. Review the lessons.</Link>
      ))}
      {wrong.length > 0 && <h2 className="text-2xl">Retry your mistakes</h2>}
      {wrong.map((q) => <Check key={q.id} q={q.question ?? ""} options={q.options ?? []} answer={q.answer} why={q.explanation ?? ""} />)}
    </Page>
  );
}
