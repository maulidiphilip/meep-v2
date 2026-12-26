"use client";
import { useState } from "react";

type Props = { q: string; options: string[]; answer: string; why: string };

// Practice only: instant feedback, nothing is scored.
export default function Check({ q, options, answer, why }: Props) {
  const [picked, setPicked] = useState<string>();
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 text-stone-900">
      <p className="mb-3 font-semibold">{q}</p>
      <div className="grid gap-2">
        {options.map((o) => (
          <button key={o} type="button" onClick={() => setPicked(o)} aria-pressed={picked === o}
            className={`rounded-xl border p-3 text-left ${picked !== o ? "border-stone-200 hover:border-emerald-700" : o === answer ? "border-green-600 bg-green-50" : "border-red-500 bg-red-50"}`}>
            {o}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3">
        {picked && (picked === answer ? <><strong>Correct.</strong> {why}</> : <><strong>Not yet.</strong> Look again at the example and try another answer.</>)}
      </p>
    </div>
  );
}
