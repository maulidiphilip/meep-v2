"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto max-w-md space-y-4 p-8 text-center">
      <h1 className="text-3xl">Something went wrong</h1>
      <p>Check your connection and what you entered, then try again.</p>
      <button onClick={reset} className="rounded-xl bg-emerald-800 px-5 py-3 font-bold text-white">Try again</button>
    </main>
  );
}
