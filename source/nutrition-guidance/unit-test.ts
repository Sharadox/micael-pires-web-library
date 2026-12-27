import { expect, test } from "vitest";
import { NUTRITION_GUIDANCE } from "@sharadox/micael-pires-web-library/nutrition-guidance";

const text = (identifier: string, locale: "en" | "pt") =>
  NUTRITION_GUIDANCE.find((item) => item.identifier === identifier)!
    .paragraphs.map((paragraph) => paragraph[locale])
    .join(" ");

test("covers every topic the application explains, in both languages", () => {
  expect(NUTRITION_GUIDANCE.map((item) => item.identifier)).toEqual([
    "easy-and-special",
    "batch-cooking",
    "iron-and-vitamin-c",
    "tea-and-coffee",
    "beans-soak-and-rinse",
    "ground-flax",
    "what-food-alone-leaves-short",
    "salt-and-iodine",
    "not-medical-advice",
  ]);
  for (const item of NUTRITION_GUIDANCE) {
    expect(item.title.en.length > 0 && item.title.pt.length > 0, item.identifier).toBe(true);
    expect(item.paragraphs.length, item.identifier).toBeGreaterThan(0);
    for (const paragraph of item.paragraphs) {
      expect(paragraph.en.trim().length > 0 && paragraph.pt.trim().length > 0, item.identifier).toBe(true);
    }
  }
});

test("gives supplement facts as information only, leaving the decision to the doctor", () => {
  const english = text("what-food-alone-leaves-short", "en");
  expect(english).toMatch(/vitamin D/);
  expect(english).toMatch(/EPA and DHA/);
  expect(english).toMatch(/iodine/);
  expect(english).toMatch(/ask your doctor about a blood test \(vitamin D, ferritin, B12, iodine\)/);
  expect(english).not.toMatch(/\byou (must|should) (take|buy)\b/i);
  expect(text("not-medical-advice", "en")).toMatch(/talk to your doctor or a registered dietitian/);
  expect(text("not-medical-advice", "pt")).toMatch(/nutricionista/);
});

test("explains the batch routine, iron pairing and why flax is ground", () => {
  expect(text("batch-cooking", "en")).toMatch(/one hour on Sunday/i);
  expect(text("iron-and-vitamin-c", "en")).toMatch(/vitamin C/);
  expect(text("tea-and-coffee", "en")).toMatch(/hour/);
  expect(text("ground-flax", "en")).toMatch(/undigested/);
  expect(text("beans-soak-and-rinse", "en")).toMatch(/rinse/i);
});
