import { expect, test } from "vitest";
import { amountText, doseText } from "@sharadox/micael-pires-web-library/dose-text";

test("a dose in words: sets × amount in its measure, the rest, the reserve and the running share", () => {
  expect(doseText({ sets: 3, amount: [8, 12], rest: 90, reserve: 2 }, "repetitions", false, "en")).toBe(
    "3 × 8–12 reps · 90 s rest · 2 in reserve",
  );
  expect(doseText({ sets: 1, amount: 20, rest: 0, runShare: 0.5 }, "minutes", false, "pt")).toBe(
    "1 × 20 min · 50% a correr",
  );
  expect(doseText({ sets: 2, amount: 30, rest: 60 }, "seconds", true, "en")).toBe("2 × 30 s · Each side · 60 s rest");
});

test("an amount alone", () => {
  expect(amountText([8, 12], "repetitions", "pt")).toBe("8–12 rep.");
  expect(amountText(400, "meters", "en")).toBe("400 m");
});
