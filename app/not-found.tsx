import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-md space-y-4 p-8 text-center">
      <h1 className="text-3xl">Page not found</h1>
      <p>It may have moved, or your account cannot open it.</p>
      <Link href="/" className="underline">Go to the home page</Link>
    </main>
  );
}
