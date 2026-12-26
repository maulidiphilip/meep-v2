import { auth } from "@clerk/nextjs/server";
import { eq, sql } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/db";
import { attempts, topics } from "@/db/schema";

export default async function Progress() {
  const { userId } = await auth.protect();
  const rows = await db
    .select({
      id: topics.id,
      title: topics.title,
      tries: sql<number>`count(*)::int`,
      best: sql<number>`max(round(100.0 * ${attempts.score} / ${attempts.total}))::int`,
    })
    .from(attempts)
    .innerJoin(topics, eq(topics.id, attempts.topicId))
    .where(eq(attempts.userId, userId))
    .groupBy(topics.id);

  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-bold">My progress</h1>
      {rows.length === 0 && <p className="mt-4">Take a quiz and your score will appear here.</p>}
      {rows.map((r) => (
        <Link key={r.id} href={`/topics/${r.id}`} className="mt-5 block">
          <span className="flex justify-between"><span>{r.title} (attempts: {r.tries})</span><strong>{r.best}%</strong></span>
          <progress value={r.best} max={100} className="w-full accent-emerald-700" />
        </Link>
      ))}
    </main>
  );
}
