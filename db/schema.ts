import { integer, jsonb, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const subjects = pgTable("subjects", {
  id: serial().primaryKey(),
  name: text().notNull().unique(),
});

export const topics = pgTable("topics", {
  id: serial().primaryKey(),
  subjectId: integer().notNull().references(() => subjects.id, { onDelete: "cascade" }),
  title: text().notNull(),
  form: integer().notNull().default(4),
  notes: text().notNull(),
});

export const questions = pgTable("questions", {
  id: serial().primaryKey(),
  topicId: integer().notNull().references(() => topics.id, { onDelete: "cascade" }),
  prompt: text().notNull(),
  options: jsonb().$type<string[]>().notNull(),
  answer: integer().notNull(), // index into options; never send to the browser before submit
  explanation: text().notNull(),
});

export const attempts = pgTable("attempts", {
  id: serial().primaryKey(),
  userId: text().notNull(), // Clerk user id
  topicId: integer().notNull().references(() => topics.id, { onDelete: "cascade" }),
  answers: jsonb().$type<Record<string, number>>().notNull(),
  score: integer().notNull(),
  total: integer().notNull(),
  createdAt: timestamp().notNull().defaultNow(),
});

export const lessons = pgTable("lessons", {
  id: serial().primaryKey(),
  topicId: integer().notNull().references(() => topics.id, { onDelete: "cascade" }),
  title: text().notNull(),
  youtubeId: text(), // empty until a video is recorded
  notes: text().notNull(),
});

export const tutors = pgTable("tutors", {
  id: serial().primaryKey(),
  name: text().notNull(),
  subject: text().notNull(),
  bio: text().notNull(),
});
