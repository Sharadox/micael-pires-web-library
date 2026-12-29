import { expect, test } from "vitest";
import { listOpenQuestions } from "@sharadox/micael-pires-web-library/finance-open-question";
import { SAMPLE_FINANCE_SUMMARY } from "@sharadox/micael-pires-web-library/finance-sample-summary";

test("dated questions first, newest first, then the undated by identifier, in every language alike", () => {
  expect(listOpenQuestions(SAMPLE_FINANCE_SUMMARY).map((question) => question.identifier)).toEqual([
    "sol-origin",
    "usdt-flow",
    "etoro-open-position-value",
  ]);
  const questions = listOpenQuestions({
    ...SAMPLE_FINANCE_SUMMARY,
    openQuestions: [
      { identifier: "b", kind: "price-unknown", asset: "A" },
      { identifier: "old", kind: "price-unknown", asset: "OLD", date: "2021-01-01" },
      { identifier: "a", kind: "price-unknown", asset: "B" },
      { identifier: "new", kind: "price-unknown", asset: "NEW", date: "2024-01-01" },
    ],
  });
  expect(questions.map((question) => question.identifier)).toEqual(["new", "old", "a", "b"]);
});
