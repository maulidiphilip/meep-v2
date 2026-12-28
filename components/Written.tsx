"use client";
import { useState } from "react";

type Props = { question: string; marks: number; points: string[] };

export default function Written({ question, marks, points }: Props) {
  const [answer, setAnswer] = useState("");
  const [show, setShow] = useState(false);
  const [ticked, setTicked] = useState<string[]>([]);
  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-5">
      <p className="font-semibold">{question} <span className="font-normal text-stone-500">[{marks}]</span></p>
      <textarea value={answer} onChange={(e) => setAnswer(e.target.value)} readOnly={show} rows={5} aria-label={question}
        placeholder="Write your answer in full sentences" className="mt-3 w-full rounded-lg border border-stone-300 p-3" />
      {!show ? (
        <button type="button" disabled={answer.trim().length < 15} onClick={() => setShow(true)}
          className="mt-2 rounded-xl bg-emerald-800 px-5 py-3 font-bold text-white disabled:opacity-40">Show mark scheme</button>
      ) : (
        <div className="mt-3 space-y-2">
          <p>Tick each point your answer clearly makes:</p>
          {points.map((p) => (
            <label key={p} className="flex gap-3">
              <input type="checkbox" checked={ticked.includes(p)}
                onChange={(e) => setTicked(e.target.checked ? [...ticked, p] : ticked.filter((x) => x !== p))} />{p}
            </label>
          ))}
          <p aria-live="polite" className="font-bold">Your self-mark: {Math.min(ticked.length, marks)} of {marks}</p>
        </div>
      )}
    </section>
  );
}
