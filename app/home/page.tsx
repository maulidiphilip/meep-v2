import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { getRole } from "@/lib/roles";

// Sends each person to their own area after signing in.
export default async function Home() {
  await auth.protect();
  const role = await getRole();
  redirect(role === "admin" ? "/admin" : role === "teacher" ? "/teach" : "/learn");
}
