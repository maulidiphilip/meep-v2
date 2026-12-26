import { auth } from "@clerk/nextjs/server";
import { asc } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/db";

export default async function Subjects() {
  await auth.protect();
  const list = await db.query.subjects.findMany({ orderBy: (s) => asc(s.name) });
  const topics = await db.query.topics.findMany({ columns: { id: true, title: true, subjectId: true } });

  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="text-2xl font-bold">Subjects</h1>
      {list.length === 0 && <p className="mt-4">No subjects yet. Run the seed script.</p>}
      {list.map((s) => (
        <section key={s.id} className="mt-6 border-l-4 border-emerald-700 pl-4">
          <h2 className="font-semibold">{s.name}</h2>
          {topics.filter((t) => t.subjectId === s.id).map((t) => (
            <Link key={t.id} href={`/topics/${t.id}`} className="block py-2 underline">{t.title}</Link>
          ))}
        </section>
      ))}
    </main>
  );
}
