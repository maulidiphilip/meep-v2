import type { Metadata } from "next";
import { ClerkProvider, Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = { title: "MEep", description: "Learning for Malawian secondary students" };

const links = [["/subjects", "Subjects"], ["/progress", "Progress"], ["/tutors", "Tutors"]];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white font-sans text-slate-900 antialiased">
        <ClerkProvider>
          <header className="bg-emerald-800 text-white">
            <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-4 p-4">
              <Link href="/" className="mr-auto text-xl font-bold">MEep</Link>
              <Show when="signed-out">
                <SignInButton />
                <SignUpButton />
              </Show>
              <Show when="signed-in">
                <nav className="flex gap-4">
                  {links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
                </nav>
                <UserButton />
              </Show>
            </div>
          </header>
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
