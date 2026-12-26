export type Marked = { id: number; answer: number };

export function score(questions: Marked[], answers: Record<string, number>) {
  return questions.filter((q) => answers[q.id] === q.answer).length;
}
