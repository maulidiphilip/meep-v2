import { auth } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { topics } from "@/db/schema";

export default async function Topic({ params }: { params: Promise<{ id: string }> }) {
  await auth.protect();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const topic = await db.query.topics.findFirst({ where: eq(topics.id, id) });
  if (!topic) notFound();

  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="text-2xl font-bold">{topic.title}</h1>
      <p className="mt-4 whitespace-pre-line leading-7">{topic.notes}</p>
      <Link href={`/topics/${id}/quiz`} className="mt-6 inline-block rounded-lg bg-emerald-700 px-5 py-3 font-semibold text-white">Start quiz</Link>
    </main>
  );
}
