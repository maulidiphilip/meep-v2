import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { db } from "@/db";
import * as t from "@/db/schema";
import { requireRole } from "@/lib/roles";
import { Page, button } from "@/lib/ui";
import { saveLesson } from "../../actions";

export default async function EditLesson({ params }: { params: Promise<{ id: string }> }) {
  await requireRole("teacher", "admin");
  const { id } = await params;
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
      <form action={saveLesson} className="space-y-4">
        <input type="hidden" name="id" value={id} />
        {fields.map(([name, label, value]) => (
          <label key={name} className="block font-semibold">{label}
            <textarea name={name} defaultValue={value ?? ""} rows={["notes", "example", "options"].includes(name) ? 5 : 2} className="mt-1 w-full rounded-lg border border-stone-300 bg-white p-3 font-normal" />
          </label>
        ))}
        <button className={button}>Save lesson</button>
      </form>
    </Page>
  );
}
