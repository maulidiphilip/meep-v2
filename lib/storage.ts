import "server-only";
import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import { del, get, put } from "@vercel/blob";

// Online: a private Vercel Blob store. On your computer: the uploads folder.
const cloud = !!(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);

export async function saveFile(name: string, data: Buffer) {
  if (cloud) await put(name, data, { access: "private", contentType: "application/pdf" });
  else {
    await mkdir("uploads", { recursive: true });
    await writeFile(`uploads/${name}`, data);
  }
}

export async function openFile(name: string): Promise<BodyInit | null> {
  if (!cloud) return new Uint8Array(await readFile(`uploads/${name}`));
  const result = await get(name, { access: "private" });
  return result?.statusCode === 200 ? result.stream : null;
}

export async function removeFile(name: string) {
  await (cloud ? del(name) : unlink(`uploads/${name}`)).catch(() => {});
}
