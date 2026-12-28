import Link from "next/link";
import { notFound } from "next/navigation";
import { getCourse } from "@/lib/data";
import { Page, button, card } from "@/lib/ui";

export default async function Topic({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { topics, lessons } = await getCourse();
  const topic = topics.find((t) => t.id === id);
  if (!topic) notFound();
  return (
    <Page title={topic.name}>
      <ol className="space-y-3">
        {lessons.filter((l) => l.topic === id).map((l, i) => (
          <li key={l.id}>
            <Link href={`/lessons/${l.id}`} className={`${card} flex items-center gap-4`}>
              <span className={`grid size-10 place-items-center rounded-full font-bold ${l.done ? "bg-emerald-800 text-white" : "bg-stone-100"}`}>{l.done ? "✓" : i + 1}</span>
              <span className="font-semibold">{l.subtopic_name}</span>
            </Link>
          </li>
        ))}
      </ol>
      <Link href={`/topics/${id}/test`} className={button}>Take the topic test</Link>
      <Link href={`/topics/${id}/written`} className="ml-4 underline">Practise written answers</Link>
    </Page>
  );
}
