import { asc } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/db";
import * as t from "@/db/schema";
import { requireRole } from "@/lib/roles";
import { Page, button, card } from "@/lib/ui";
import { addLesson, addQuestion, addSubject, addTopic } from "./actions";

const input = "w-full rounded-lg border border-stone-300 bg-white p-3";

function Pick({ name, rows }: { name: string; rows: { id: string; name: string }[] }) {
  return <select name={name} aria-label={name} required className={input}>{rows.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</select>;
}
function Field({ name, label, type = "text" }: { name: string; label: string; type?: string }) {
  return <input name={name} type={type} placeholder={label} aria-label={label} required className={input} />;
}
function Form({ title, action, children }: { title: string; action: (f: FormData) => Promise<void>; children: React.ReactNode }) {
  return <form action={action} className={`${card} space-y-3`}><h2 className="text-xl">{title}</h2>{children}<button className={button}>Add</button></form>;
}

export default async function Admin() {
  await requireRole("teacher", "admin");
  const [classes, subjects, topics, lessons] = await Promise.all([
    db.select().from(t.classes),
    db.select().from(t.subjects).orderBy(asc(t.subjects.name)),
    db.select().from(t.topics).orderBy(asc(t.topics.name)),
    db.select().from(t.subtopics),
  ]);
  return (
    <Page title="Teacher workspace">
      <Form title="New subject" action={addSubject}><Pick name="class" rows={classes} /><Field name="name" label="Subject name" /></Form>
      <Form title="New topic" action={addTopic}><Pick name="subject" rows={subjects} /><Field name="name" label="Topic name" /><Field name="number" label="Topic number" type="number" /></Form>
      <Form title="New lesson" action={addLesson}><Pick name="topic" rows={topics} /><Field name="name" label="Lesson title" /></Form>
      <Form title="New test question" action={addQuestion}>
        <Pick name="topic" rows={topics} /><Field name="question" label="Question" />
        <textarea name="options" required rows={3} placeholder="Options, one per line" aria-label="Options" className={input} />
        <Field name="answer" label="Correct answer (exactly as in options)" /><Field name="explanation" label="Why it is correct" />
      </Form>
      <div className={card}>
        <h2 className="text-xl">Edit lessons</h2>
        {lessons.map((l) => <Link key={l.id} href={`/teach/lessons/${l.id}`} className="block py-2 underline">{l.subtopic_name}</Link>)}
      </div>
    </Page>
  );
}
