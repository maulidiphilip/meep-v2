import { eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { completeLesson } from "@/app/actions";
import { db } from "@/db";
import * as t from "@/db/schema";
import { getCourse } from "@/lib/data";
import { Page, button, card } from "@/lib/ui";

export default async function Lesson({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { lessons } = await getCourse();
  const lesson = lessons.find((l) => l.id === id);
  if (!lesson) notFound();
  const [videos, notes] = await Promise.all([
    db.select().from(t.videos).where(eq(t.videos.subtopic, id)),
    db.select().from(t.introNotes).where(eq(t.introNotes.subtopic, id)),
  ]);
  const text = notes.flatMap((n) => [n.paragraph1, n.paragraph2, n.paragraph3, n.paragraph4]).filter(Boolean);
  return (
    <Page title={lesson.subtopic_name}>
      <Link href={`/topics/${lesson.topic}`} className="underline">Back to topic</Link>
      {videos.filter((v) => v.video_url?.startsWith("https://www.youtube")).map((v) => (
        <iframe key={v.id} src={v.video_url!} title={v.title ?? "Lesson video"} className="aspect-video w-full rounded-2xl" allowFullScreen />
      ))}
      <article className={`${card} space-y-3 leading-7`}>
        <p className="font-semibold">{lesson.description}</p>
        {text.map((p, i) => <p key={i}>{p}</p>)}
      </article>
      <form action={completeLesson}>
        <input type="hidden" name="lesson" value={id} />
        <button className={button}>{lesson.done ? "Back to lessons" : "I understand, mark as done"}</button>
      </form>
    </Page>
  );
}
