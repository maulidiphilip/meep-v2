import Link from "next/link";
import { getCourse } from "@/lib/data";
import { Bar, Page, button, card } from "@/lib/ui";

export default async function Learn() {
  const { subjects, lessons, classes } = await getCourse();
  const next = lessons.find((l) => !l.done);
  return (
    <Page title="Your learning">
      {next && (
        <section className={`${card} border-l-8 border-l-amber-400`}>
          <p className="text-stone-500">Up next</p>
          <h2 className="mb-3 text-xl font-bold">{next.subtopic_name}</h2>
          <Link href={`/lessons/${next.id}`} className={button}>Continue lesson</Link>
        </section>
      )}
      {classes.map((c) => (
        <section key={c.id}>
          <h2 className="mb-2 font-bold">{c.name}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {subjects.filter((s) => s.class === c.id).map((s) => {
              const own = lessons.filter((l) => l.subject === s.id);
              return (
                <Link key={s.id} href={`/subjects/${s.id}`} className={`${card} hover:border-emerald-700`}>
                  <h3 className="text-lg font-semibold">{s.name}</h3>
                  <Bar done={own.filter((l) => l.done).length} total={own.length} />
                </Link>
              );
            })}
          </div>
          {!subjects.some((s) => s.class === c.id) && <p className="text-stone-500">No subjects yet.</p>}
        </section>
      ))}
    </Page>
  );
}
