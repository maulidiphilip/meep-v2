"use server";
import { auth } from "@clerk/nextjs/server";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import * as t from "@/db/schema";

const FORM4 = "666bbcfd0ddf861bc3606b04";
const FORM3 = "666bbd7b0ddf861bc3606b09";

// Every exported function can be called from a browser, so each one checks the user.
const signedIn = () => auth.protect();

// The pages expect "_id", as the old API sent it.
const out = ({ id, ...row }) => ({ _id: id, ...row });
const find = async (table, ...where) => (await db.select().from(table).where(and(...where))).map(out);
const byId = async (table, id) => (await find(table, eq(table.id, String(id))))[0] ?? null;
const create = async (table, values) => out((await db.insert(table).values(values).returning())[0]);
const fill = async (row, field, table) => row && { ...row, [field]: await byId(table, row[field]) };

async function getClass(id) {
  return { foundClass: await byId(t.classes, id), subjects: await find(t.subjects, eq(t.subjects.class, id)) };
}
// public: the landing page shows these
export async function checkInternet() { return true; }
export async function getForm4class() { return getClass(FORM4); }
export async function getForm3class() { return getClass(FORM3); }

export async function getAllTutors() {
  await signedIn();
  return { data: await find(t.tutors) };
}
export async function getTutorById(id) {
  await signedIn();
  return {
    tutor: await byId(t.tutors, id),
    contacts: await find(t.contacts, eq(t.contacts.tutor, id)),
    comments: await find(t.feedback, eq(t.feedback.tutor, id)),
    subjects: await find(t.tutorSubjects, eq(t.tutorSubjects.tutor, id)),
  };
}
export async function getSubjectById(id) {
  await signedIn();
  return { foundSubject: await fill(await byId(t.subjects, id), "class", t.classes), topics: await find(t.topics, eq(t.topics.subject, id)) };
}
export async function getSubjectWithSubtopics(classId, name) {
  await signedIn();
  const [subject] = await find(t.subjects, eq(t.subjects.class, classId), eq(t.subjects.name, name));
  if (!subject) return { message: "Subject not found" };
  const topics = await Promise.all((await find(t.topics, eq(t.topics.subject, subject._id))).map(async (topic) => ({
    ...topic, subject, subtopics: await find(t.subtopics, eq(t.subtopics.topic, topic._id)),
  })));
  return { foundSubject: await fill(subject, "class", t.classes), topics };
}
export async function getTopicById(id) {
  await signedIn();
  const topic = await fill(await fill(await byId(t.topics, id), "subject", t.subjects), "class", t.classes);
  return { ...topic, subtopics: await find(t.subtopics, eq(t.subtopics.topic, id)), test: await find(t.tests, eq(t.tests.topic, id)) };
}
export async function getSubtopicById(id) {
  await signedIn();
  return {
    foundSubtopic: await byId(t.subtopics, id),
    notes: await find(t.introNotes, eq(t.introNotes.subtopic, id)),
    videos: await find(t.videos, eq(t.videos.subtopic, id)),
    quizzes: await find(t.quizzes, eq(t.quizzes.subtopic, id)),
  };
}
export async function getTestById(id) {
  await signedIn();
  return { test: await fill(await byId(t.tests, id), "topic", t.topics), questions: await find(t.testQuestions, eq(t.testQuestions.test, id)) };
}
export async function getCustomerFeedbackByTutorId(id) {
  await signedIn();
  return find(t.feedback, eq(t.feedback.tutor, id));
}
export async function postComment({ name, feedback, tutor }) {
  await signedIn();
  return create(t.feedback, { name, feedback, tutor });
}
export async function postStudentData(user) {
  const { userId } = await signedIn();
  if ((await find(t.students, eq(t.students.stripe_student_id, userId))).length) return { error: "Already Available" };
  return create(t.students, { stripe_student_id: userId, username: user?.username, firstname: user?.firstName, lastname: user?.lastName });
}
export async function postStudentResponse({ student_response, student, testQuestion }) {
  const { userId } = await signedIn();
  if ((await find(t.studentResponses, eq(t.studentResponses.userId, userId), eq(t.studentResponses.testQuestion, testQuestion))).length) return { error: "Already available" };
  return create(t.studentResponses, { student_response, student, testQuestion, userId });
}
export async function getTestScore(studentId, testId) {
  await signedIn();
  const rows = await find(t.testPerformances, eq(t.testPerformances.student, studentId), eq(t.testPerformances.test, testId));
  return Promise.all(rows.map(async (r) => fill(await fill(r, "student", t.students), "test", t.tests)));
}

// Payments come later: every topic is open.
export async function postPayment() {}
export async function updatePayment() {}
export async function getPayment() { return { isPaidFor: true }; }
