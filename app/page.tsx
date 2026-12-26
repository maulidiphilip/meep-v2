import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="text-3xl font-bold">Learn a topic, then test yourself.</h1>
      <nav className="mt-6 flex gap-3">
        <Link href="/subjects" className="rounded-lg bg-emerald-700 px-5 py-3 font-semibold text-white">Choose a subject</Link>
        <Link href="/progress" className="rounded-lg border border-slate-300 px-5 py-3 font-semibold">My progress</Link>
      </nav>
    </main>
  );
}
