import { expect, test } from "vitest";
import { canDownload, canManage } from "./permissions";

test("teachers manage only their own work", () => {
  expect(canManage("teacher", "a", "a")).toBe(true);
  expect(canManage("teacher", "a", "b")).toBe(false);
  expect(canManage("student", "a", "a")).toBe(false);
  expect(canManage("admin", "a", "b")).toBe(true);
});

test("students cannot download unapproved files", () => {
  expect(canDownload("student", "s", { status: "review", authorId: "t" })).toBe(false);
  expect(canDownload("student", "s", { status: "published", authorId: "t" })).toBe(true);
});
