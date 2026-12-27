import { count, eq } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/db";
import * as t from "@/db/schema";
import { requireRole } from "@/lib/roles";
import { Page, card } from "@/lib/ui";

export default async function Overview() {
  await requireRole("admin");
  const n = async (q: Promise<{ n: number }[]>) => (await q)[0].n;
  const stats = [
    ["Lessons to review", await n(db.select({ n: count() }).from(t.subtopics).where(eq(t.subtopics.status, "review"))), "/admin/review"],
    ["Questions to review", await n(db.select({ n: count() }).from(t.testQuestions).where(eq(t.testQuestions.status, "review"))), "/admin/review"],
    ["Published lessons", await n(db.select({ n: count() }).from(t.subtopics).where(eq(t.subtopics.status, "published"))), "/teach"],
    ["Tests taken", await n(db.select({ n: count() }).from(t.attempts)), "/admin"],
  ] as const;
  return (
    <Page title="Overview">
      <div className="grid grid-cols-2 gap-4">
        {stats.map(([label, value, href]) => <Link key={label} href={href} className={card}><p className="text-4xl font-bold text-emerald-800">{value}</p><p>{label}</p></Link>)}
      </div>
    </Page>
  );
}
