import Link from "next/link";

const steps = [
  ["Watch and read", "Short lessons with notes for each topic."],
  ["Test yourself", "Quizzes marked straight away, with explanations."],
  ["See your progress", "Find the topics that need more work."],
];

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="max-w-lg text-4xl font-bold">Revise for your exams, one topic at a time.</h1>
      <Link href="/subjects" className="mt-6 inline-block rounded-lg bg-emerald-700 px-6 py-3 font-semibold text-white">Start learning</Link>
      <ul className="mt-12 grid gap-6 sm:grid-cols-3">
        {steps.map(([title, text]) => (
          <li key={title} className="border-t-4 border-amber-400 pt-3">
            <h2 className="font-semibold">{title}</h2>
            <p className="text-slate-600">{text}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
