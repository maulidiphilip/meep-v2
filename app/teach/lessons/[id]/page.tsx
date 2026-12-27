import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { db } from "@/db";
import * as t from "@/db/schema";
import { own } from "@/lib/own";
import { Page, button } from "@/lib/ui";
import { deleteLesson, saveLesson, submitLesson } from "../../actions";

export default async function EditLesson({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await own(id);
  const [lesson] = await db.select().from(t.subtopics).where(eq(t.subtopics.id, id));
  if (!lesson) notFound();
  const notes = await db.select().from(t.introNotes).where(eq(t.introNotes.subtopic, id));
  const [video] = await db.select().from(t.videos).where(eq(t.videos.subtopic, id));
  const check = lesson.checks?.[0];
  const fields = [
    ["name", "Title", lesson.subtopic_name],
    ["objective", "Goal", lesson.objective],
    ["notes", "Notes", notes.flatMap((n) => [n.paragraph1, n.paragraph2, n.paragraph3, n.paragraph4]).filter(Boolean).join("\n\n")],
    ["example", "Worked example", lesson.example],
    ["mistake", "Common mistake", lesson.mistake],
    ["video", "YouTube link", video?.video_url],
    ["q", "Practice question", check?.q],
    ["options", "Practice options, one per line", check?.options.join("\n")],
    ["answer", "Practice answer", check?.answer],
    ["why", "Why it is correct", check?.why],
  ] as const;

  return (
    <Page title="Edit lesson">
      <p>Status: <strong>{lesson.status}</strong>. Saving returns it to draft, hidden from students.</p>
      {lesson.feedback && <p className="rounded-xl bg-amber-100 p-4">Reviewer: {lesson.feedback}</p>}
      <form action={saveLesson} className="space-y-4">
        <input type="hidden" name="id" value={id} />
        {fields.map(([name, label, value]) => (
          <label key={name} className="block font-semibold">{label}
            <textarea name={name} defaultValue={value ?? ""} rows={["notes", "example", "options"].includes(name) ? 5 : 2} className="mt-1 w-full rounded-lg border border-stone-300 bg-white p-3 font-normal" />
          </label>
        ))}
        <button className={button}>Save lesson</button>
      </form>
      <form action={submitLesson}><input type="hidden" name="id" value={id} /><button className={button}>Send saved draft for review</button></form>
      <details><summary>Delete lesson</summary><form action={deleteLesson} className="mt-2"><input type="hidden" name="id" value={id} /><button className="rounded-xl border border-red-600 p-3 text-red-700">Yes, delete it permanently</button></form></details>
    </Page>
  );
}
