import { ClerkProvider, Show, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { getRole } from "@/lib/roles";

const links = [["/learn", "Learn"], ["/library", "Library"], ["/practice", "Practise"], ["/progress", "Progress"], ["/tutors", "Tutors"]];

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const role = await getRole();
  return (
    <div className="pb-20">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center gap-6 p-4">
          <Link href="/" className="mr-auto text-2xl font-black text-emerald-800">MEep<span className="text-amber-500">.</span></Link>
          <Show when="signed-in">
            <nav className="fixed inset-x-0 bottom-0 z-10 flex justify-around border-t border-stone-200 bg-white p-4 font-semibold sm:static sm:gap-6 sm:border-0 sm:p-0">
              {links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
            </nav>
            {(role === "admin" || role === "teacher") && <Link href="/home" className="underline">My workspace</Link>}
            <UserButton />
          </Show>
          <Show when="signed-out"><Link href="/sign-in" className="font-semibold">Log in</Link></Show>
        </div>
      </header>
      {children}
    </div>
  );
}
