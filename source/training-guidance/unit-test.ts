import { expect, test } from "vitest";
import { TRAINING_GUIDANCE } from "@sharadox/micael-pires-web-library/training-guidance";
import { TRAINING_SOURCES } from "@sharadox/micael-pires-web-library/training-source";

const SOURCES = new Set(TRAINING_SOURCES.map((source) => source.identifier));

test("has every text the application shows, once each, in both languages", () => {
  const identifiers = TRAINING_GUIDANCE.map((entry) => entry.identifier);
  expect(identifiers).toEqual([
    "how-to-use",
    "pain-rule",
    "physiotherapist",
    "progression",
    "deload",
    "warm-up",
    "breathing",
    "running",
    "pulling-without-a-bar",
    "rest-day",
    "sleep",
    "not-medical-advice",
  ]);
  for (const entry of TRAINING_GUIDANCE) {
    expect(entry.title.en.length && entry.title.pt.length).toBeGreaterThan(2);
    expect(entry.paragraphs.length).toBeGreaterThan(0);
    for (const paragraph of entry.paragraphs) {
      expect(paragraph.en.length).toBeGreaterThan(30);
      expect(paragraph.pt.length).toBeGreaterThan(30);
      expect(paragraph.pt).not.toMatch(/\b(você|academia|tela|celular)\b/i);
    }
    for (const source of entry.sources ?? []) expect(SOURCES.has(source), source).toBe(true);
  }
});

test("names the warning signs that call for a physiotherapist, and the pain threshold", () => {
  const text = (identifier: string) =>
    TRAINING_GUIDANCE.find((entry) => entry.identifier === identifier)
      ?.paragraphs.map((paragraph) => paragraph.en)
      .join(" ") ?? "";
  for (const sign of ["returns", "swelling", "gives way", "night", "48 hours"]) {
    expect(text("physiotherapist")).toContain(sign);
  }
  expect(text("pain-rule")).toContain("3 out of 10");
  expect(text("sleep")).toContain("20:00");
});
