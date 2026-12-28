import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as t from "../db/schema";

const questions: [string, number, string[]][] = [
  ["Describe two methods an analyst could use to research a school's current library system.", 4, ["Observation: watching the librarian at work", "This shows how the process really happens", "Interview: asking staff questions face to face", "Follow-up questions give more detail", "Questionnaire: written questions to many users", "Examining documents: studying loan cards or records to find the data used"]],
  ["Explain the difference between validation and verification.", 3, ["Validation is an automatic check that data is sensible or follows rules", "Verification checks data was entered or copied accurately", "A correct example of either, such as a range check or double entry", "Valid data can still be wrong"]],
  ["A field accepts whole numbers from 1 to 50. Give normal, extreme and abnormal test data and state what should happen to each.", 3, ["Normal: a value inside the range, such as 25, accepted", "Extreme: 1 or 50, accepted", "Abnormal: such as 51, 0 or text, rejected"]],
  ["A hospital is replacing its patient records system. Explain why parallel implementation would be suitable.", 3, ["Old and new systems run at the same time", "If the new system fails, the old one still works", "Patient data is not lost, which matters for safety", "Results from both can be compared", "Staff have time to learn the new system"]],
  ["Give two items found in technical documentation and explain why a programmer needs them.", 4, ["Program listing or code", "Needed to find and fix errors", "Flowcharts or algorithms", "They show the logic when changing the program", "File structures or variable list", "They show how data is stored"]],
  ["Explain how a new system would be evaluated.", 3, ["Compare it with the original requirements", "Gather feedback from users", "Check efficiency and ease of use", "Identify limitations", "Suggest improvements"]],
];

async function main() {
  const sql = postgres(process.env.DATABASE_URL!);
  const db = drizzle(sql);
  for (const [i, [question, marks, points]] of questions.entries()) {
    const row = { id: `ict7-w${i + 1}`, topic: "ict7", question, marks, points };
    await db.insert(t.writtenQuestions).values(row).onConflictDoUpdate({ target: t.writtenQuestions.id, set: row });
  }
  console.log("Written questions added.");
  await sql.end();
}

main();
