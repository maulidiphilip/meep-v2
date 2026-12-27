import Link from "next/link";
import { notFound } from "next/navigation";
import { getCourse } from "@/lib/data";
import { Bar, Page, card } from "@/lib/ui";

export default async function Subject({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { subjects, topics, lessons } = await getCourse();
  const subject = subjects.find((s) => s.id === id);
  if (!subject) notFound();
  return (
    <Page title={subject.name}>
      {topics.filter((t) => t.subject === id).map((t) => {
        const own = lessons.filter((l) => l.topic === t.id);
        return (
          <Link key={t.id} href={`/topics/${t.id}`} className={`${card} block`}>
            <h2 className="font-semibold">Topic {t.number}: {t.name}</h2>
            <Bar done={own.filter((l) => l.done).length} total={own.length} />
          </Link>
        );
      })}
    </Page>
  );
}
