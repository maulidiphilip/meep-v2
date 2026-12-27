import "server-only";
import { auth, currentUser } from "@clerk/nextjs/server";
import { notFound } from "next/navigation";

// Call this in every admin page AND every admin action.
export async function requireAdmin() {
  await auth.protect();
  const user = await currentUser();
  if (user?.publicMetadata?.role !== "admin") notFound();
}
