export const button = "inline-block rounded-xl bg-emerald-800 px-6 py-3 font-bold text-white shadow-[0_4px_0_var(--color-emerald-900)] active:translate-y-0.5";
export const card = "rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition";

export function Page({ title, children }: { title: string; children: React.ReactNode }) {
  return <main className="mx-auto max-w-3xl space-y-5 p-5"><h1 className="text-3xl leading-tight sm:text-4xl">{title}</h1>{children}</main>;
}

export function Bar({ done, total }: { done: number; total: number }) {
  const label = total === 0 ? "Coming soon" : done === total ? "Completed" : `${done} of ${total} lessons done`;
  return (
    <div className="mt-2">
      <progress value={done} max={total || 1} aria-label={label} className="h-2 w-full accent-amber-400" />
      <p className="text-sm text-stone-600">{label}</p>
    </div>
  );
}
