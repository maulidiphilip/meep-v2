import { expect, test } from "vitest";
import { score } from "./quiz";

test("counts only correct answers", () => {
  const qs = [{ id: 1, answer: 0 }, { id: 2, answer: 2 }];
  expect(score(qs, { "1": 0, "2": 1 })).toBe(1);
  expect(score(qs, {})).toBe(0);
});
