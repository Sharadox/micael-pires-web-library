import { expect, test } from "vitest";
import { listOpenQuestions } from "@sharadox/micael-pires-web-library/finance-open-question";
import { SAMPLE_FINANCE_SUMMARY } from "@sharadox/micael-pires-web-library/finance-sample-summary";

test("dated questions first, newest first, then the undated by title", () => {
  expect(listOpenQuestions(SAMPLE_FINANCE_SUMMARY).map((question) => question.identifier)).toEqual([
    "sol-origin",
    "usdt-flow",
    "older-wallet",
  ]);
  const questions = listOpenQuestions({
    ...SAMPLE_FINANCE_SUMMARY,
    openQuestions: [
      { identifier: "b", title: "B", detail: "B." },
      { identifier: "old", title: "Old", detail: "Old.", date: "2021-01-01" },
      { identifier: "a", title: "A", detail: "A." },
      { identifier: "new", title: "New", detail: "New.", date: "2024-01-01" },
    ],
  });
  expect(questions.map((question) => question.identifier)).toEqual(["new", "old", "a", "b"]);
});
