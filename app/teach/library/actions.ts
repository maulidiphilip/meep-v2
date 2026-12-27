"use server";
import { randomUUID } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import { eq } from "drizzle-orm";
import { refresh } from "next/cache";
import { z } from "zod";
import { db } from "@/db";
import { resources } from "@/db/schema";
import { getRole, requireRole } from "@/lib/roles";

export async function addResource(f: FormData) {
  const me = await requireRole("teacher", "admin");
  const title = z.string().trim().min(3).max(150).parse(f.get("title"));
  const subject = z.string().min(1).parse(f.get("subject"));
  const link = String(f.get("url") ?? "").trim();
  const upload = f.get("file");
  let file: string | null = null;

  if (upload instanceof File && upload.size > 0) {
    const bytes = Buffer.from(await upload.arrayBuffer());
    // check the content itself, not the name the browser sent
    if (upload.size > 5_000_000 || bytes.subarray(0, 5).toString() !== "%PDF-") throw new Error("Upload a PDF of 5 MB or less.");
    file = `${randomUUID()}.pdf`;
    await mkdir("uploads", { recursive: true });
    await writeFile(`uploads/${file}`, bytes);
  }
  const url = !file ? z.url({ protocol: /^https?$/ }).parse(link) : null;
  const status = (await getRole()) === "admin" ? "published" : "review";
  await db.insert(resources).values({ title, subject, url, file, status, authorId: me });
  refresh();
}

export async function deleteResource(f: FormData) {
  const me = await requireRole("teacher", "admin");
  const [row] = await db.select().from(resources).where(eq(resources.id, String(f.get("id"))));
  if (!row || (row.authorId !== me && (await getRole()) !== "admin")) return;
  await db.delete(resources).where(eq(resources.id, row.id));
  if (row.file) await unlink(`uploads/${row.file}`).catch(() => {});
  refresh();
}
