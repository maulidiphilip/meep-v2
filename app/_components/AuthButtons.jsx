"use client";
import { Show, UserButton } from "@clerk/nextjs";
import Link from "next/link";

const button = "bg-gray-700 text-gray-200 hover:text-green-600 hover:cursor-pointer font-semibold rounded-lg shadow-lg py-2 px-6";

export default function AuthButtons() {
  return (
    <div className="mt-8 flex justify-center items-center gap-8">
      <Show when="signed-out">
        <Link href="/sign-in" className={button}>Login</Link>
        <Link href="/sign-up" className={button}>Register</Link>
      </Show>
      <Show when="signed-in">
        <Link href="/subjects" className={button}>Continue learning</Link>
        <UserButton />
      </Show>
    </div>
  );
}
