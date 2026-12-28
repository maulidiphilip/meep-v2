import { boolean, integer, jsonb, pgTable, text, timestamp, unique } from "drizzle-orm/pg-core";

const id = () => text().primaryKey().$defaultFn(() => crypto.randomUUID());
const ref = (table: () => { id: any }) => text().notNull().references(() => table().id, { onDelete: "cascade" });

export const classes = pgTable("classes", { id: id(), name: text().notNull() });
export const subjects = pgTable("subjects", {
  id: id(), class: ref(() => classes), name: text().notNull(),
  image_url: text(), description: text(), creator_name: text(),
});
export const topics = pgTable("topics", {
  id: id(), class: ref(() => classes), subject: ref(() => subjects), name: text().notNull(), number: integer().notNull(),
  isPremium: boolean().notNull().default(false), banner_url: text(), topic_img_url: text(),
});
export const subtopics = pgTable("subtopics", {
  id: id(), topic: ref(() => topics), subtopic_name: text().notNull(),
  status: text().$type<"draft" | "review" | "published">().notNull().default("published"), authorId: text(), feedback: text(),
  objective: text(), example: text(), mistake: text(),
  checks: jsonb().$type<{ q: string; options: string[]; answer: string; why: string }[]>(),
  description: text(), subtopic_img_url: text(), subtopic_video_url: text(),
});
export const introNotes = pgTable("intro_notes", {
  id: id(), subtopic: ref(() => subtopics), paragraph1: text(), paragraph2: text(), paragraph3: text(), paragraph4: text(),
});
export const videos = pgTable("videos", {
  id: id(), subtopic: ref(() => subtopics), video_url: text(), title: text(), isLocked: boolean().notNull().default(false),
});
export const quizzes = pgTable("quizzes", {
  id: id(), subtopic: ref(() => subtopics), quiz_name: text(), description: text(),
  questions: jsonb().$type<unknown[]>().notNull().default([]),
});
export const tests = pgTable("tests", { id: id(), topic: ref(() => topics), name: text() });
export const testQuestions = pgTable("test_questions", {
  id: id(), test: ref(() => tests), question: text(), answer: text().notNull(), options: jsonb().$type<string[]>(), explanation: text(), status: text().notNull().default("published"), authorId: text(), marks: integer().notNull(),
});
export const students = pgTable("students", {
  id: id(), stripe_student_id: text().notNull().unique(), // holds the Clerk user id
  username: text(), firstname: text(), lastname: text(),
});
export const studentResponses = pgTable("student_responses", {
  id: id(), userId: text().notNull(), student: text(), testQuestion: ref(() => testQuestions), student_response: text(),
}, (t) => [unique().on(t.userId, t.testQuestion)]);
export const testPerformances = pgTable("test_performances", {
  id: id(), student: ref(() => students), test: ref(() => tests), feedback: text().notNull(), grade: integer().notNull(),
});
export const tutors = pgTable("tutors", {
  id: id(), name: text().notNull(), image_url: text(), experience: text(), location: text(), masteredSubject: text(),
  facebookLink: text(), gmailLink: text(), whatsappLink: text(), linkedInProfileLink: text(),
});
export const contacts = pgTable("contacts", { id: id(), tutor: ref(() => tutors), number: text() });
export const tutorSubjects = pgTable("tutor_subjects", { id: id(), tutor: ref(() => tutors), name: text() });
export const feedback = pgTable("customer_feedback", {
  id: id(), tutor: ref(() => tutors), name: text(), feedback: text(), createdAt: timestamp({ mode: "string" }).notNull().defaultNow(),
});
export const lessonDone = pgTable("lesson_done", {
  id: id(), userId: text().notNull(), subtopic: ref(() => subtopics),
}, (t) => [unique().on(t.userId, t.subtopic)]);
export const attempts = pgTable("attempts", {
  id: id(), userId: text().notNull(), test: ref(() => tests), answers: jsonb().$type<Record<string, string>>().notNull(),
  score: integer().notNull(), total: integer().notNull(), createdAt: timestamp().notNull().defaultNow(),
});
export const resources = pgTable("resources", {
  id: id(), subject: ref(() => subjects), title: text().notNull(), url: text(), file: text(),
  status: text().$type<"review" | "published" | "rejected">().notNull(), authorId: text().notNull(),
  createdAt: timestamp().notNull().defaultNow(),
});
export const writtenQuestions = pgTable("written_questions", {
  id: id(), topic: ref(() => topics), question: text().notNull(), marks: integer().notNull(),
  points: jsonb().$type<string[]>().notNull(),
});
