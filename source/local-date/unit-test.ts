import { expect, test } from "vitest";
import { localDate } from "@sharadox/micael-pires-web-library/local-date";

test("the device's own calendar date, as yyyy-mm-dd", () => {
  expect(localDate(new Date(2026, 0, 5, 23, 59))).toBe("2026-01-05");
  expect(localDate(new Date(2026, 11, 27, 0, 1))).toBe("2026-12-27");
  expect(localDate()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
});
