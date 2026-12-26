import { auth } from "@clerk/nextjs/server";
import { db } from "@/db";
import { tutors } from "@/db/schema";

export default async function Tutors() {
  await auth.protect();
  const list = await db.select().from(tutors);

  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-bold">Tutors</h1>
      <p className="mt-2 text-slate-600">Ask a parent or guardian before arranging lessons.</p>
      {list.map((t) => (
        <article key={t.id} className="mt-6 border-l-4 border-amber-400 pl-4">
          <h2 className="font-semibold">{t.name}, {t.subject}</h2>
          <p>{t.bio}</p>
        </article>
      ))}
    </main>
  );
}
