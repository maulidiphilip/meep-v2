import { auth } from "@clerk/nextjs/server";
import { asc, eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { lessons, topics } from "@/db/schema";

export default async function Topic({ params }: { params: Promise<{ id: string }> }) {
  await auth.protect();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const topic = await db.query.topics.findFirst({ where: eq(topics.id, id) });
  if (!topic) notFound();
  const list = await db.select().from(lessons).where(eq(lessons.topicId, id)).orderBy(asc(lessons.id));

  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-bold">{topic.title}</h1>
      <ol className="mt-4 list-decimal pl-5">
        {list.map((l) => <li key={l.id} className="py-2"><Link href={`/lessons/${l.id}`} className="underline">{l.title}</Link></li>)}
      </ol>
      <Link href={`/topics/${id}/quiz`} className="mt-6 inline-block rounded-lg bg-emerald-700 px-5 py-3 font-semibold text-white">Take the topic quiz</Link>
    </main>
  );
}
