import Link from "next/link";
import { button, card } from "@/lib/ui";

const steps = [["1. Learn", "Watch a short lesson and read the notes."], ["2. Test", "Answer questions on the topic."], ["3. Improve", "See your scores and go back to weak topics."]];

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl p-5">
      <section className="rounded-3xl bg-emerald-900 p-8 text-white">
        <h1 className="max-w-md text-4xl font-black leading-tight">Get ready for your exams, one lesson at a time.</h1>
        <p className="mt-3 text-emerald-100">For Form 3 and Form 4 students in Malawi.</p>
        <Link href="/learn" className="mt-6 inline-block rounded-xl bg-amber-400 px-6 py-3 font-bold text-stone-900">Start learning</Link>
      </section>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {steps.map(([h, p]) => <div key={h} className={card}><h2 className="font-bold">{h}</h2><p className="text-stone-600">{p}</p></div>)}
      </div>
      <Link href="/sign-up" className={`${button} mt-6`}>Create a free account</Link>
    </main>
  );
}
