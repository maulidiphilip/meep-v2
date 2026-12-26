import { auth } from "@clerk/nextjs/server";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { attempts, topics } from "@/db/schema";

export default async function Progress() {
  const { userId } = await auth.protect();
  const rows = await db
    .select({ id: attempts.id, title: topics.title, score: attempts.score, total: attempts.total, at: attempts.createdAt })
    .from(attempts)
    .innerJoin(topics, eq(topics.id, attempts.topicId))
    .where(eq(attempts.userId, userId))
    .orderBy(desc(attempts.id))
    .limit(20);

  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="text-2xl font-bold">My progress</h1>
      {rows.length === 0 && <p className="mt-4">Take a quiz and your score will appear here.</p>}
      <ul className="mt-4 divide-y divide-slate-200">
        {rows.map((r) => (
          <li key={r.id} className="flex justify-between gap-4 py-3">
            <span>{r.title} <small className="block text-slate-500">{r.at.toLocaleDateString("en-GB")}</small></span>
            <strong>{r.score}/{r.total}</strong>
          </li>
        ))}
      </ul>
    </main>
  );
}
