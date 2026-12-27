"use server";
import { clerkClient } from "@clerk/nextjs/server";
import { refresh } from "next/cache";
import { z } from "zod";
import { requireRole } from "@/lib/roles";

export async function setRole(form: FormData) {
  const me = await requireRole("admin");
  const userId = z.string().startsWith("user_").parse(form.get("userId"));
  const role = z.enum(["student", "teacher", "admin"]).parse(form.get("role"));
  if (userId === me) return; // stops you locking yourself out
  const client = await clerkClient();
  await client.users.updateUserMetadata(userId, { publicMetadata: { role } });
  refresh();
}
