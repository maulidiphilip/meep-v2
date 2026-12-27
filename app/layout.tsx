import { ClerkProvider, Show, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { getRole, type Role } from "@/lib/roles";
import "./globals.css";

export const metadata = { title: "MEep", description: "Learning for Malawian secondary students" };

const menus: Record<Role, string[][]> = {
  student: [["/learn", "Learn"], ["/progress", "Progress"], ["/tutors", "Tutors"]],
  teacher: [["/teach", "Teach"], ["/learn", "Student view"]],
  admin: [["/admin", "Users"], ["/teach", "Teach"], ["/learn", "Student view"]],
};

export default async function Layout({ children }: { children: React.ReactNode }) {
  const role = await getRole();
  return (
    <html lang="en">
      <body className="bg-stone-50 pb-20 text-stone-900 antialiased">
        <ClerkProvider>
          <header className={`border-b border-stone-200 ${role === "admin" || role === "teacher" ? "border-t-8 border-t-emerald-900" : ""} bg-white`}>
            <div className="mx-auto flex max-w-3xl items-center gap-6 p-4">
              <Link href="/" className="mr-auto text-2xl font-black text-emerald-800">MEep<span className="text-amber-500">.</span></Link>
              <Show when="signed-in">
                <nav className="fixed inset-x-0 bottom-0 z-10 flex justify-around border-t border-stone-200 bg-white p-4 font-semibold sm:static sm:gap-6 sm:border-0 sm:p-0">
                  {menus[role ?? "student"].map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
                </nav>
                <UserButton />
              </Show>
              <Show when="signed-out"><Link href="/sign-in" className="font-semibold">Log in</Link></Show>
            </div>
          </header>
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
