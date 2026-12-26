import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { lessons, topics, tutors } from "./schema";

async function main() {
  const sql = postgres(process.env.DATABASE_URL!);
  const db = drizzle(sql);
  if (!(await db.select().from(lessons)).length) {
    const all = await db.select().from(topics);
    if (!all.length) throw new Error("Run db/seed.ts first.");
    await db.insert(lessons).values(all.map((t) => ({ topicId: t.id, title: `Introduction to ${t.title.toLowerCase()}`, notes: t.notes })));
  }
  if (!(await db.select().from(tutors)).length) {
    await db.insert(tutors).values([{ name: "Sample Tutor", subject: "Mathematics", bio: "Placeholder profile. Replace with a vetted teacher." }]);
  }
  console.log("Version 2 data ready.");
  await sql.end();
}

main();
