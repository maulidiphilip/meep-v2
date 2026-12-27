import { expect, test } from "vitest";
import { review } from "./mistakes";

test("uses only the latest attempt", () => {
  const qs = [{ id: "q", test: "t", answer: "A" }];
  const old = { test: "t", answers: { q: "B" }, score: 0, total: 1 };
  const fixed = { test: "t", answers: { q: "A" }, score: 1, total: 1 };
  expect(review([fixed, old], qs)).toEqual({ weak: [], wrong: [] });
  expect(review([old], qs)).toEqual({ weak: ["t"], wrong: qs });
});
