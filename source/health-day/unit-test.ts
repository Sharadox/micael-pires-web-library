import { expect, test } from "vitest";
import { emptyHealthDay } from "@sharadox/micael-pires-web-library/health-day";

test("an empty day has every part, all of them empty", () => {
  expect(emptyHealthDay("2026-12-28")).toEqual({
    version: 1,
    date: "2026-12-28",
    training: { date: "2026-12-28", sessions: {}, runs: [] },
    nutrition: { date: "2026-12-28", meals: {}, habits: {} },
  });
});
