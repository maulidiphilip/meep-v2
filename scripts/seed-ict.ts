import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as t from "../db/schema";

type Q = [question: string, right: string, wrong1: string, wrong2: string, why: string];
const mix = ([q, a, b, c, why]: Q, i: number) => {
  const all = [a, b, c];
  return { q, options: [...all.slice(i % 3), ...all.slice(0, i % 3)], answer: a, why };
};

const lessons: { name: string; goal: string; notes: string; example: string; mistake: string; checks: Q[] }[] = [
  { name: "7.1 Analysis", goal: "Choose a method to research the current system and say what analysis produces.",
    notes: "Analysts study the current system by observation, interviews, questionnaires and examining existing documents. They record inputs, outputs, processing and problems, then agree user and information requirements and the hardware and software needed. These form the system specification.",
    example: "A school library wants a new system.\nObserve the librarian issuing books.\nInterview the librarian for detail.\nGive students a short questionnaire.\nExamine the paper loan cards.",
    mistake: "Naming a method without its drawback. In observation, people may work differently because they are watched.",
    checks: [["Which method suits hundreds of users?", "Questionnaire", "Interview", "Observation", "It reaches many people quickly."], ["A drawback of observation is that…", "people may change how they work", "it cannot show the process", "it needs every user to write", "Being watched affects behaviour."]] },
  { name: "7.2 Design", goal: "Design data structures, input and output formats and validation.",
    notes: "Design covers file and data structures (field names, types, lengths), input forms, output reports and validation routines: range, length, type, format, presence and check digit checks.",
    example: "Student record:\nAdmissionNo: text, 6 characters, format check\nAge: integer, range 10 to 20\nSurname: text, presence check",
    mistake: "Saying validation proves data is correct. It only checks that data is sensible. Verification checks it was copied accurately.",
    checks: [["Which check stops an age of 200?", "Range check", "Presence check", "Check digit", "200 is outside the allowed limits."], ["A required field is left blank. Which check catches it?", "Presence check", "Length check", "Range check", "It checks that something was entered."]] },
  { name: "7.3 Development and testing", goal: "Plan tests using normal, extreme and abnormal data.",
    notes: "The system is built from the design, then tested: first each module, then the whole system. A test plan lists the test data, the expected result and the actual result. Live data with known results is also used.",
    example: "Field accepts marks from 0 to 100.\nNormal: 55, accepted\nExtreme: 0 and 100, accepted\nAbnormal: 101 or 'ten', rejected",
    mistake: "Treating extreme data as wrong data. Extreme values are on the boundary and must be accepted.",
    checks: [["For a range of 0 to 100, which is extreme data?", "100", "101", "50", "It is on the boundary and is accepted."], ["'ten' typed in a number field is…", "abnormal data", "normal data", "extreme data", "It should be rejected."]] },
  { name: "7.4 Implementation", goal: "Compare the four ways of changing to a new system.",
    notes: "Direct: the old system stops and the new one starts at once. Parallel: both run together for a time. Pilot: one branch or department changes first. Phased: the system is introduced one part at a time.",
    example: "A shop chain installs new tills in one branch first. When they work well, the other branches follow. This is pilot implementation.",
    mistake: "Mixing up pilot and phased. Pilot is the whole system in one place; phased is one part at a time.",
    checks: [["Which method is riskiest if the new system fails?", "Direct", "Parallel", "Pilot", "There is no old system to fall back on."], ["Running old and new systems together is…", "parallel", "phased", "direct", "Both run side by side."]] },
  { name: "7.5 Documentation", goal: "Tell user documentation from technical documentation.",
    notes: "User documentation helps people use the system: purpose, how to load, run and save, sample screens, error messages and FAQs. Technical documentation helps programmers maintain it: program listings, flowcharts, file structures, variables and hardware and software requirements.",
    example: "'How do I print a report?' belongs in the user guide.\nA flowchart of the fee calculation belongs in technical documentation.",
    mistake: "Putting program code in the user guide. Ordinary users do not need it.",
    checks: [["Which belongs in technical documentation?", "Program flowcharts", "How to print", "Frequently asked questions", "Maintainers need the logic."], ["Who mainly reads user documentation?", "People operating the system", "Programmers fixing code", "Hardware makers", "It explains how to use it."]] },
  { name: "7.6 Evaluation", goal: "Judge a system against its original requirements.",
    notes: "Evaluation compares the finished system with the task requirements: is it efficient, easy to use and suitable? Users' feedback is gathered, limitations are identified and improvements suggested.",
    example: "Requirement: find a book record in under 5 seconds.\nResult: average 2 seconds, so it is met.\nLimitation: no search by author. Improvement: add one.",
    mistake: "Writing 'it works well' with no comparison to a requirement or evidence.",
    checks: [["Evaluation compares the system with…", "its original requirements", "the programmer's salary", "the newest computer", "That shows whether it succeeded."], ["After finding a limitation you should…", "suggest an improvement", "delete the system", "skip documentation", "Evaluation leads to improvements."]] },
];

const test: Q[] = [
  ["What is the first stage of the systems life cycle?", "Analysis", "Design", "Testing", "You study the problem before designing."],
  ["Which method lets the analyst ask follow-up questions?", "Interview", "Questionnaire", "Examining documents", "It is a two-way conversation."],
  ["Which is a disadvantage of interviews?", "They take a long time", "No follow-up is possible", "They show no opinions", "Each person is met separately."],
  ["What is produced at the end of analysis?", "System specification", "Test results", "User guide", "It states what is required."],
  ["Which check limits a password to at least 8 characters?", "Length check", "Range check", "Format check", "It counts characters."],
  ["Which check suits a code like AB123?", "Format check", "Range check", "Presence check", "It checks the pattern of characters."],
  ["A field accepts 1 to 31. Which is abnormal data?", "32", "31", "15", "32 is outside the range."],
  ["Why test with live data?", "Results can be compared with known ones", "It never contains errors", "It replaces test plans", "Real data with known results shows accuracy."],
  ["A company changes one department's part of the system at a time. This is…", "phased", "parallel", "direct", "The system arrives in parts."],
  ["An advantage of parallel implementation is…", "a backup if the new system fails", "lowest cost", "least work for staff", "The old system is still running."],
  ["Which belongs in user documentation?", "Meaning of error messages", "Program listing", "List of variables", "Users need to act on messages."],
  ["Evaluation mainly asks whether…", "requirements have been met", "code is long", "hardware is new", "It judges success."],
];

async function main() {
  const sql = postgres(process.env.DATABASE_URL!);
  const db = drizzle(sql);
  const put = (table: any, row: any) => db.insert(table).values(row).onConflictDoUpdate({ target: table.id, set: row });
  const form4 = "666bbcfd0ddf861bc3606b04";
  await put(t.subjects, { id: "ict", class: form4, name: "ICT (IGCSE 0417)" });
  await put(t.topics, { id: "ict7", class: form4, subject: "ict", name: "The systems life cycle", number: 7 });
  for (const [i, l] of lessons.entries()) {
    const id = `ict7-${i + 1}`;
    await put(t.subtopics, { id, topic: "ict7", subtopic_name: l.name, objective: l.goal, example: l.example, mistake: l.mistake, checks: l.checks.map(mix) });
    await put(t.introNotes, { id: `${id}-n`, subtopic: id, paragraph1: l.notes });
  }
  await put(t.tests, { id: "ict7-test", topic: "ict7", name: "Systems life cycle test" });
  for (const [i, row] of test.entries()) {
    const m = mix(row, i);
    await put(t.testQuestions, { id: `ict7-q${i + 10}`, test: "ict7-test", question: m.q, options: m.options, answer: m.answer, explanation: m.why, marks: 1 });
  }
  console.log("Chapter 7 added: 6 lessons, 12 test questions.");
  await sql.end();
}

main();
