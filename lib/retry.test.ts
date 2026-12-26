import { expect, test } from "vitest";
import { wrongIds } from "./retry";

test("returns wrong and unanswered questions", () => {
  const qs = [{ id: 1, answer: 0 }, { id: 2, answer: 2 }, { id: 3, answer: 1 }];
  expect(wrongIds(qs, { "1": 0, "2": 1 })).toEqual([2, 3]);
});
