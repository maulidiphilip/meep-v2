"use client";
import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Shell({ title, links, children }: { title: string; links: string[][]; children: React.ReactNode }) {
  const path = usePathname();
  return (
    <div className="min-h-screen md:flex">
      <aside className="flex flex-col gap-4 bg-emerald-900 p-4 text-white md:sticky md:top-0 md:h-screen md:w-60">
        <div className="flex items-center justify-between">
          <p className="text-2xl font-black">MEep<span className="text-amber-400">.</span> <span className="text-sm font-normal text-amber-400">{title}</span></p>
          <UserButton />
        </div>
        <nav className="flex gap-2 overflow-x-auto md:flex-col">
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined}
              className={`whitespace-nowrap rounded-xl px-4 py-3 font-semibold ${path === href ? "bg-amber-400 text-stone-900" : "hover:bg-white/10"}`}>{label}</Link>
          ))}
        </nav>
        <a href="/learn" target="_blank" className="text-sm underline md:mt-auto">Open student site ↗</a>
      </aside>
      <div className="min-w-0 flex-1 py-4">{children}</div>
    </div>
  );
}
