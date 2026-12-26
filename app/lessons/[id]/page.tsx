import { auth } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { lessons } from "@/db/schema";

export default async function Lesson({ params }: { params: Promise<{ id: string }> }) {
  await auth.protect();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const lesson = await db.query.lessons.findFirst({ where: eq(lessons.id, id) });
  if (!lesson) notFound();

  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-bold">{lesson.title}</h1>
      {lesson.youtubeId ? (
        <iframe className="mt-4 aspect-video w-full" src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(lesson.youtubeId)}`} title={lesson.title} allowFullScreen />
      ) : (
        <p className="mt-4 rounded-lg bg-slate-100 p-4">No video yet. Read the notes below.</p>
      )}
      <p className="mt-4 whitespace-pre-line leading-7">{lesson.notes}</p>
      <Link href={`/topics/${lesson.topicId}`} className="mt-6 inline-block underline">Back to topic</Link>
    </main>
  );
}
