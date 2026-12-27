import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import * as t from "@/db/schema";
import { getCourse } from "@/lib/data";
import { Bar, Page, card } from "@/lib/ui";

export default async function Progress() {
  const { userId, lessons } = await getCourse();
  const rows = await db.select({ id: t.attempts.id, name: t.tests.name, at: t.attempts.createdAt, score: t.attempts.score, total: t.attempts.total })
    .from(t.attempts).innerJoin(t.tests, eq(t.tests.id, t.attempts.test))
    .where(eq(t.attempts.userId, userId)).orderBy(desc(t.attempts.createdAt)).limit(15);
  return (
    <Page title="My progress">
      <div className={card}><Bar done={lessons.filter((l) => l.done).length} total={lessons.length} /></div>
      {rows.length === 0 && <p>Take a topic test to see your scores.</p>}
      {rows.map((r) => <div key={r.id} className={`${card} flex justify-between`}><span>{r.name}<small className="block text-stone-500">{r.at.toLocaleString("en-GB", { timeZone: "Africa/Blantyre", dateStyle: "medium", timeStyle: "short" })}</small></span><strong>{r.score}/{r.total}</strong></div>)}
    </Page>
  );
}
