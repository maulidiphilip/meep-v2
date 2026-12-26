import Link from "next/link";
import Check from "@/components/Check";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl space-y-12 p-5">
      <section className="rounded-3xl bg-emerald-900 p-7 text-white sm:p-10">
        <h1 className="max-w-lg text-4xl leading-tight sm:text-5xl">Understand it, don’t just memorise it.</h1>
        <p className="mt-4 max-w-md text-emerald-100">Short lessons with worked examples and practice that explains itself, for Form 3 and Form 4 students in Malawi.</p>
        <Link href="/learn" className="mt-6 inline-block rounded-xl bg-amber-400 px-6 py-3 font-bold text-stone-900">Start learning</Link>
      </section>
      <section>
        <h2 className="mb-3 text-2xl">Try one now</h2>
        <Check q="Solve 3x + 4 = 19" options={["x = 5", "x = 7", "x = 15"]} answer="x = 5" why="Subtract 4 to get 3x = 15, then divide by 3." />
      </section>
      <section className="ruled pl-5">
        <h2 className="text-2xl">How a lesson works</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Know the goal before you start.</li>
          <li>Follow a worked example, step by step.</li>
          <li>See the mistake many people make.</li>
          <li>Practise, then take the topic test.</li>
        </ol>
      </section>
    </main>
  );
}
