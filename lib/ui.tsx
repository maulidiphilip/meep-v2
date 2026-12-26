export const button = "inline-block rounded-xl bg-emerald-800 px-5 py-3 font-semibold text-white hover:bg-emerald-900";
export const card = "rounded-2xl border border-stone-200 bg-white p-5";

export function Page({ title, children }: { title: string; children: React.ReactNode }) {
  return <main className="mx-auto max-w-3xl space-y-5 p-5"><h1 className="text-3xl font-bold tracking-tight">{title}</h1>{children}</main>;
}

export function Bar({ done, total }: { done: number; total: number }) {
  return (
    <div>
      <progress value={done} max={total || 1} className="h-2 w-full accent-emerald-700" />
      <p className="text-sm text-stone-500">{done} of {total} lessons done</p>
    </div>
  );
}
