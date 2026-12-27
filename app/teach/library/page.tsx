import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import * as t from "@/db/schema";
import { getRole, requireRole } from "@/lib/roles";
import { Page, button, card } from "@/lib/ui";
import { addResource, deleteResource } from "./actions";

const input = "w-full rounded-lg border border-stone-300 bg-white p-3";

export default async function TeachLibrary() {
  const me = await requireRole("teacher", "admin");
  const admin = (await getRole()) === "admin";
  const subjects = await db.select({ id: t.subjects.id, name: t.subjects.name, form: t.classes.name })
    .from(t.subjects).innerJoin(t.classes, eq(t.classes.id, t.subjects.class));
  const mine = await db.select().from(t.resources).where(admin ? undefined : eq(t.resources.authorId, me)).orderBy(desc(t.resources.createdAt));
  return (
    <Page title="Resource library">
      <form action={addResource} className={`${card} space-y-3`}>
        <input name="title" required placeholder="Title" aria-label="Title" className={input} />
        <select name="subject" aria-label="Subject" className={input}>{subjects.map((s) => <option key={s.id} value={s.id}>{s.name}, {s.form}</option>)}</select>
        <input name="url" type="url" placeholder="Link (leave empty if uploading)" aria-label="Link" className={input} />
        <label className="block">Or a PDF, up to 5 MB <input name="file" type="file" accept="application/pdf" className={input} /></label>
        <label className="flex gap-2"><input type="checkbox" required /> I have the right to share this.</label>
        <button className={button}>Add resource</button>
      </form>
      {mine.map((r) => (
        <form key={r.id} action={deleteResource} className={`${card} flex items-center justify-between gap-3`}>
          <span>{r.title} <small className="block text-stone-500">{r.status}</small></span>
          <input type="hidden" name="id" value={r.id} />
          <button className="text-red-700 underline">Delete</button>
        </form>
      ))}
    </Page>
  );
}
