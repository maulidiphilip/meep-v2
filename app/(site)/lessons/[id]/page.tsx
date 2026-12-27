import { eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { completeLesson } from "@/app/actions";
import Check from "@/components/Check";
import { db } from "@/db";
import * as t from "@/db/schema";
import { getCourse } from "@/lib/data";
import { Page, button, card } from "@/lib/ui";

export default async function Lesson({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { lessons } = await getCourse();
  const lesson = lessons.find((l) => l.id === id);
  if (!lesson) notFound();
  const siblings = lessons.filter((l) => l.topic === lesson.topic);
  const step = siblings.findIndex((l) => l.id === id);
  const [videos, notes] = await Promise.all([
    db.select().from(t.videos).where(eq(t.videos.subtopic, id)),
    db.select().from(t.introNotes).where(eq(t.introNotes.subtopic, id)),
  ]);
  const text = notes.flatMap((n) => [n.paragraph1, n.paragraph2, n.paragraph3, n.paragraph4]).filter(Boolean);

  return (
    <Page title={lesson.subtopic_name}>
      <div className="flex justify-between text-sm">
        <Link href={`/topics/${lesson.topic}`} className="underline">All lessons</Link>
        <span>Lesson {step + 1} of {siblings.length}</span>
      </div>
      {lesson.objective && <p className="rounded-xl bg-emerald-100 p-4"><strong>Goal:</strong> {lesson.objective}</p>}
      {videos.filter((v) => v.video_url?.startsWith("https://www.youtube")).map((v) => (
        <iframe key={v.id} src={v.video_url!} title={v.title ?? "Lesson video"} className="aspect-video w-full rounded-2xl" allowFullScreen />
      ))}
      <article className="space-y-3 text-lg leading-8">{text.map((p, i) => <p key={i}>{p}</p>)}</article>
      {lesson.example && <section className={`${card} ruled`}><h2 className="text-xl">Worked example</h2><p className="mt-2 whitespace-pre-line leading-8">{lesson.example}</p></section>}
      {lesson.mistake && <p className="rounded-xl bg-amber-100 p-4"><strong>Watch out:</strong> {lesson.mistake}</p>}
      {lesson.checks?.length ? <h2 className="text-2xl">Check your understanding</h2> : null}
      {lesson.checks?.map((c) => <Check key={c.q} {...c} />)}
      <form action={completeLesson}>
        <input type="hidden" name="lesson" value={id} />
        <button className={button}>{lesson.done ? "Back to lessons" : "I can explain this, mark as done"}</button>
      </form>
    </Page>
  );
}
