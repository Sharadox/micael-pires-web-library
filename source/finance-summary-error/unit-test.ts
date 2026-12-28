import { expect, test } from "vitest";
import { FinanceSummaryError } from "@sharadox/micael-pires-web-library/finance-summary-error";

test("names the path and the reason, and keeps the path", () => {
  const error = new FinanceSummaryError("$.version", "an unknown version");
  expect(error.message).toBe("$.version: an unknown version");
  expect(error.path).toBe("$.version");
  expect(error.name).toBe("FinanceSummaryError");
  expect(error).toBeInstanceOf(Error);
});
