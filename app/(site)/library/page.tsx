import { auth } from "@clerk/nextjs/server";
import { and, desc, eq, ilike } from "drizzle-orm";
import { db } from "@/db";
import * as t from "@/db/schema";
import { Page, button, card } from "@/lib/ui";

export default async function Library({ searchParams }: { searchParams: Promise<{ q?: string; subject?: string }> }) {
  await auth.protect();
  const { q, subject } = await searchParams;
  const subjects = await db.select({ id: t.subjects.id, name: t.subjects.name, form: t.classes.name })
    .from(t.subjects).innerJoin(t.classes, eq(t.classes.id, t.subjects.class));
  const rows = await db.select().from(t.resources).where(and(
    eq(t.resources.status, "published"),
    q ? ilike(t.resources.title, `%${q}%`) : undefined,
    subject ? eq(t.resources.subject, subject) : undefined,
  )).orderBy(desc(t.resources.createdAt)).limit(50);
  const label = (id: string) => { const s = subjects.find((x) => x.id === id); return s ? `${s.name}, ${s.form}` : ""; };
  return (
    <Page title="Library">
      <form className="flex flex-wrap gap-2">
        <input name="q" defaultValue={q} placeholder="Search by title" aria-label="Search" className="min-w-0 flex-1 rounded-lg border border-stone-300 bg-white p-3" />
        <select name="subject" defaultValue={subject ?? ""} aria-label="Subject" className="rounded-lg border border-stone-300 bg-white p-3">
          <option value="">All subjects</option>
          {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}, {s.form}</option>)}
        </select>
        <button className={button}>Search</button>
      </form>
      {rows.length === 0 && <p>Nothing found yet.</p>}
      {rows.map((r) => (
        <a key={r.id} href={r.url ?? `/library/${r.id}/file`} target="_blank" rel="noreferrer" className={`${card} block hover:border-emerald-700`}>
          <p className="font-semibold">{r.title}</p>
          <p className="text-sm text-stone-600">{r.file ? "PDF download" : "Web link"} · {label(r.subject)}</p>
        </a>
      ))}
    </Page>
  );
}
