import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as t from "../db/schema";

async function main() {
  const sql = postgres(process.env.DATABASE_URL!);
  const db = drizzle(sql);
  const form4 = "666bbcfd0ddf861bc3606b04";
  const add = (table: any, row: object) => db.insert(table).values(row).onConflictDoNothing();
  await add(t.classes, { id: form4, name: "Form 4" });
  await add(t.classes, { id: "666bbd7b0ddf861bc3606b09", name: "Form 3" });
  await add(t.subjects, { id: "s1", class: form4, name: "Mathematics", description: "Sample subject" });
  await add(t.topics, { id: "t1", class: form4, subject: "s1", name: "Linear equations", number: 1 });
  await add(t.subtopics, { id: "st1", topic: "t1", subtopic_name: "Solving for x", description: "Sample lesson" });
  await add(t.introNotes, { id: "n1", subtopic: "st1", paragraph1: "Do the same thing to both sides." });
  await add(t.tests, { id: "te1", topic: "t1", name: "Sample test" });
  await add(t.testQuestions, { id: "q1", test: "te1", question: "Solve x + 2 = 5", answer: "3", marks: 1 });
  await add(t.tutors, { id: "tu1", name: "Sample Tutor", masteredSubject: "Mathematics" });
  await add(t.subtopics, { id: "st2", topic: "t1", subtopic_name: "Equations with two steps", description: "Undo addition first, then multiplication." });
  await add(t.introNotes, { id: "n2", subtopic: "st2", paragraph1: "2x + 3 = 11, so 2x = 8 and x = 4." });
  await add(t.testQuestions, { id: "q2", test: "te1", question: "Solve 2x + 3 = 11", answer: "4", marks: 1 });
  console.log("Sample data added.");
  await sql.end();
}

main();
