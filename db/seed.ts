import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { questions, subjects, topics } from "./schema";

const data = [
  {
    subject: "Computer Studies",
    title: "Input and output devices",
    notes: "Input devices send data into a computer, for example a keyboard, mouse or scanner.\n\nOutput devices present results, for example a monitor, printer or speaker.",
    quiz: [
      ["Which is an input device?", ["Printer", "Scanner", "Speaker"], 1, "A scanner sends data into the computer."],
      ["Which is an output device?", ["Monitor", "Mouse", "Microphone"], 0, "A monitor shows results."],
      ["A touchscreen is…", ["Input only", "Output only", "Both input and output"], 2, "It shows images and reads touch."],
    ],
  },
  {
    subject: "Mathematics",
    title: "Linear equations",
    notes: "To solve a linear equation, do the same operation to both sides until the unknown is alone.\n\nExample: 2x + 3 = 11, so 2x = 8 and x = 4.",
    quiz: [
      ["Solve x + 5 = 12", ["7", "17", "5"], 0, "Subtract 5 from both sides."],
      ["Solve 3x = 18", ["15", "6", "54"], 1, "Divide both sides by 3."],
      ["Solve 2x - 4 = 10", ["3", "14", "7"], 2, "Add 4, then divide by 2."],
    ],
  },
] as const;

async function main() {
  const sql = postgres(process.env.DATABASE_URL!);
  const db = drizzle(sql);
  if ((await db.select().from(subjects)).length) {
    console.log("Already seeded.");
  } else {
    await db.transaction(async (tx) => {
      for (const item of data) {
        const [s] = await tx.insert(subjects).values({ name: item.subject }).returning();
        const [t] = await tx.insert(topics).values({ subjectId: s.id, title: item.title, notes: item.notes }).returning();
        await tx.insert(questions).values(
          item.quiz.map(([prompt, options, answer, explanation]) => ({ topicId: t.id, prompt, options: [...options], answer, explanation })),
        );
      }
    });
    console.log("Seeded.");
  }
  await sql.end();
}

main();
