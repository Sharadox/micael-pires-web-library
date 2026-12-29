import { expect, test } from "vitest";
import { openQuestionAnchor } from "@sharadox/micael-pires-web-library/finance-question-anchor";

test("an open question's address on the page", () => {
  expect(openQuestionAnchor("usdt-flow")).toBe("open-question-usdt-flow");
});
