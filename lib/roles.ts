import "server-only";
import { auth, currentUser } from "@clerk/nextjs/server";
import { notFound } from "next/navigation";
import { cache } from "react";

export type Role = "student" | "teacher" | "admin";

export const getRole = cache(async (): Promise<Role | null> => {
  const { userId } = await auth();
  if (!userId) return null;
  const role = (await currentUser())?.publicMetadata?.role;
  return role === "admin" || role === "teacher" ? role : "student"; // no role means student
});

// Call this in every protected page AND server action. Layouts alone are not enough.
export async function requireRole(...allowed: Role[]) {
  const { userId } = await auth.protect();
  const role = await getRole();
  if (!role || !allowed.includes(role)) notFound();
  return userId;
}
