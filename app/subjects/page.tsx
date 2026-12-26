import { auth } from "@clerk/nextjs/server";
import { asc } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/db";

export default async function Subjects({ searchParams }: { searchParams: Promise<{ form?: string }> }) {
  await auth.protect();
  const form = Number((await searchParams).form);
  const list = await db.query.subjects.findMany({ orderBy: (s) => asc(s.name) });
  const all = await db.query.topics.findMany();
  const shown = [1, 2, 3, 4].includes(form) ? all.filter((t) => t.form === form) : all;

  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-bold">Subjects</h1>
      <nav className="mt-3 flex gap-4 underline">
        <Link href="/subjects">All</Link>
        {[1, 2, 3, 4].map((f) => <Link key={f} href={`/subjects?form=${f}`}>Form {f}</Link>)}
      </nav>
      {shown.length === 0 && <p className="mt-4">No topics for this form yet.</p>}
      {list.filter((s) => shown.some((t) => t.subjectId === s.id)).map((s) => (
        <section key={s.id} className="mt-6 border-l-4 border-emerald-700 pl-4">
          <h2 className="font-semibold">{s.name}</h2>
          {shown.filter((t) => t.subjectId === s.id).map((t) => (
            <Link key={t.id} href={`/topics/${t.id}`} className="block py-2 underline">{t.title} (Form {t.form})</Link>
          ))}
        </section>
      ))}
    </main>
  );
}
