type Attempt = { test: string; answers: Record<string, string>; score: number; total: number };
const clean = (s = "") => s.trim().toLowerCase();

// attempts must be newest first: only the latest try at each test counts
export function review<Q extends { id: string; test: string; answer: string }>(attempts: Attempt[], questions: Q[]) {
  const latest = [...new Map([...attempts].reverse().map((a) => [a.test, a])).values()];
  return {
    weak: latest.filter((a) => a.score / a.total < 0.7).map((a) => a.test),
    wrong: questions.filter((q) => latest.some((a) => a.test === q.test && q.id in a.answers && clean(a.answers[q.id]) !== clean(q.answer))),
  };
}
