import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as t from "../db/schema";

async function main() {
  const sql = postgres(process.env.DATABASE_URL!);
  const db = drizzle(sql);
  const put = (table: any, row: any) => db.insert(table).values(row).onConflictDoUpdate({ target: table.id, set: row });

  await put(t.subtopics, {
    id: "st1", topic: "t1", subtopic_name: "Solving for x", objective: "Solve one-step equations and check your answer.",
    example: "x + 7 = 12\nSubtract 7 from both sides: x = 5\nCheck: 5 + 7 = 12",
    mistake: "Changing only one side. An equation is a balance, so do the same to both.",
    checks: [{ q: "Solve x - 3 = 9", options: ["x = 6", "x = 12", "x = 27"], answer: "x = 12", why: "Add 3 to both sides." }],
  });
  await put(t.subtopics, {
    id: "st2", topic: "t1", subtopic_name: "Equations with two steps", objective: "Undo two operations in the right order.",
    example: "2x + 3 = 11\nSubtract 3 from both sides: 2x = 8\nDivide both sides by 2: x = 4\nCheck: 2 × 4 + 3 = 11",
    mistake: "Dividing only some of the terms. Remove the added number first.",
    checks: [{ q: "What is the first step for 5x - 2 = 13?", options: ["Add 2 to both sides", "Divide 13 by 5", "Subtract 2 from both sides"], answer: "Add 2 to both sides", why: "Adding 2 undoes subtracting 2." }],
  });
  await put(t.testQuestions, { id: "q1", test: "te1", question: "Solve x + 2 = 5", options: ["3", "7", "10"], answer: "3", explanation: "Subtract 2 from both sides.", marks: 1 });
  await put(t.testQuestions, { id: "q2", test: "te1", question: "Solve 2x + 3 = 11", options: ["7", "4", "5.5"], answer: "4", explanation: "Subtract 3, then divide by 2.", marks: 1 });

  const form3 = "666bbd7b0ddf861bc3606b09";
  await put(t.subjects, { id: "s2", class: form3, name: "Computer Studies" });
  await put(t.topics, { id: "t2", class: form3, subject: "s2", name: "Input and output", number: 1 });
  await put(t.subtopics, {
    id: "st3", topic: "t2", subtopic_name: "Input and output devices", objective: "Decide whether a device is for input, output or both.",
    example: "At a shop till:\nThe barcode scanner sends data in: input.\nThe receipt printer gives results out: output.\nThe touchscreen does both.",
    mistake: "Judging by appearance. Ask which way the data moves.",
    checks: [{ q: "A microphone is…", options: ["Input", "Output", "Both"], answer: "Input", why: "Sound goes into the computer." }],
  });
  await put(t.tests, { id: "te2", topic: "t2", name: "Input and output test" });
  await put(t.testQuestions, { id: "q3", test: "te2", question: "Which is an output device?", options: ["Keyboard", "Projector", "Scanner"], answer: "Projector", explanation: "It presents results from the computer.", marks: 1 });
  console.log("Lesson content added.");
  await sql.end();
}

main();
