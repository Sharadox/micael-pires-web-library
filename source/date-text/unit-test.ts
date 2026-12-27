import { expect, test } from "vitest";
import { dateText } from "@sharadox/micael-pires-web-library/date-text";

test("a date in words, the same day everywhere", () => {
  expect(dateText("2026-12-28", "en")).toBe("Monday, December 28, 2026");
  expect(dateText("2026-12-28", "pt")).toBe("segunda-feira, 28 de dezembro de 2026");
  expect(dateText("2026-01-05", "en", { day: "numeric", month: "short" })).toBe("Jan 5");
});
