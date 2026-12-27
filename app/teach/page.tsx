import { desc, eq } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/db";
import * as t from "@/db/schema";
import { getRole, requireRole } from "@/lib/roles";
import { Page, button, card } from "@/lib/ui";

const badge = { draft: "bg-stone-200", review: "bg-amber-200", published: "bg-green-200" };

export default async function Dashboard() {
  const me = await requireRole("teacher", "admin");
  const all = (await getRole()) === "admin";
  const lessons = await db.select().from(t.subtopics).where(all ? undefined : eq(t.subtopics.authorId, me)).orderBy(desc(t.subtopics.status));
  return (
    <Page title="Your lessons">
      <div className="grid grid-cols-3 gap-3">
        {(["draft", "review", "published"] as const).map((s) => (
          <div key={s} className={card}><p className="text-3xl font-bold">{lessons.filter((l) => l.status === s).length}</p><p className="capitalize">{s}</p></div>
        ))}
      </div>
      <Link href="/teach/new" className={button}>Create a lesson</Link>
      {lessons.length === 0 && <p>You have not written a lesson yet.</p>}
      {lessons.map((l) => (
        <Link key={l.id} href={`/teach/lessons/${l.id}`} className={`${card} flex justify-between gap-3 hover:border-emerald-700`}>
          <span className="font-semibold">{l.subtopic_name}</span>
          <span className={`rounded-full px-3 py-1 text-sm ${badge[l.status]}`}>{l.status}</span>
        </Link>
      ))}
    </Page>
  );
}
