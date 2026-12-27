import { existsSync } from "node:fs";
import { describe, expect, test } from "vitest";
import type { ExerciseVariation } from "@sharadox/training-web-library/exercise/type";
import { figureBound } from "@sharadox/micael-pires-web-library/figure-bound";
import type { TrainingLocale, TrainingText } from "@sharadox/micael-pires-web-library/exercise/type";
import { EXERCISES } from "@sharadox/micael-pires-web-library/exercise-list";
import { TRAINING_SOURCES } from "@sharadox/micael-pires-web-library/training-source";

/** Every exercise the plan promises, by group. */
const EXPECTED = {
  push: "wall-push-up incline-push-up knee-push-up push-up wide-push-up diamond-push-up pike-push-up elevated-pike-push-up chair-dip plank-shoulder-tap pseudo-planche-lean archer-push-up",
  core: "dead-bug bird-dog front-plank side-plank hollow-hold reverse-crunch bear-crawl-hold",
  pull: "table-row door-towel-row towel-isometric-pull prone-y-t-w-raise superman reverse-snow-angel door-frame-row towel-biceps-curl-isometric table-scapular-pull one-arm-table-row",
  warmUp: "marching leg-swing hip-circle arm-circle ankle-rock clamshell",
  agility: "shadow-boxing boxer-shuffle lateral-shuffle rope-free-skipping",
  legs: "glute-bridge single-leg-glute-bridge hip-thrust box-squat bodyweight-squat split-squat reverse-lunge step-up wall-sit single-leg-romanian-deadlift sliding-leg-curl side-lying-hip-abduction copenhagen-plank calf-raise single-leg-calf-raise tibialis-raise nordic-hamstring-curl",
  mobility:
    "cat-cow worlds-greatest-stretch hip-switch couch-stretch supported-deep-squat open-book-rotation knee-to-wall hamstring-floss towel-shoulder-dislocate neck-mobility wrist-mobility childs-pose downward-dog",
  cardio: "brisk-walk walk-run easy-run strides hill-walk",
};
const LOCALES: readonly TrainingLocale[] = ["en", "pt"];
const IDENTIFIERS = new Set(EXERCISES.map((exercise) => exercise.identifier));
const SOURCES = new Set(TRAINING_SOURCES.map((source) => source.identifier));
/** Words of Brazilian Portuguese that European Portuguese says differently. */
const BRAZILIAN =
  /\b(você|vocês|academia|tela|celular|ônibus|café da manhã|time|treino de cardio|abdômen|bumbum|tênis)\b/i;
/** Small words that stay lowercase in Title Case. */
const SMALL = new Set(["a", "an", "and", "at", "for", "in", "of", "on", "or", "the", "to", "with", "from", "by"]);

const isComplete = (text: TrainingText) =>
  LOCALES.every(
    (locale) => typeof text[locale] === "string" && text[locale].trim() === text[locale] && text[locale].length > 1,
  );
const resolves = (variation: ExerciseVariation<TrainingLocale>, own: string) =>
  "exercise" in variation
    ? variation.exercise !== own && IDENTIFIERS.has(variation.exercise)
    : isComplete(variation.text);

test("has every exercise the plan promises, each once, in its own folder", () => {
  const expected = Object.values(EXPECTED).flatMap((group) => group.split(" "));
  expect([...IDENTIFIERS].toSorted()).toEqual(expected.toSorted());
  expect(IDENTIFIERS.size).toBe(EXERCISES.length);
  for (const identifier of IDENTIFIERS) {
    expect(existsSync(`source/exercise/${identifier}/index.ts`), identifier).toBe(true);
  }
});

describe.each(EXERCISES.map((exercise) => [exercise.identifier, exercise] as const))("%s", (identifier, exercise) => {
  test("has a kebab-case identifier and every text in both languages", () => {
    expect(identifier).toMatch(/^[a-z]+(-[a-z]+)*$/);
    const texts = [
      exercise.title,
      exercise.description,
      exercise.breathing,
      exercise.kneeNote,
      ...exercise.steps,
      ...exercise.mistakes,
    ];
    for (const text of texts) expect(isComplete(text), JSON.stringify(text)).toBe(true);
    for (const text of texts) expect(text.pt, text.pt).not.toMatch(BRAZILIAN);
  });

  test("has a title in Title Case and enough guidance", () => {
    const words = exercise.title.en.split(/[\s-]+/).filter((word) => /^[a-z]/i.test(word));
    words.forEach((word, index) => {
      if (index === 0 || !SMALL.has(word)) expect(word[0], exercise.title.en).toBe(word[0]?.toUpperCase());
    });
    expect(exercise.steps.length).toBeGreaterThanOrEqual(4);
    expect(exercise.mistakes.length).toBeGreaterThanOrEqual(3);
    expect(exercise.qualities.length).toBeGreaterThan(0);
    expect(exercise.muscles.primary.length).toBeGreaterThan(0);
    expect(exercise.equipment.length).toBeGreaterThan(0);
  });

  test("has easier and harder versions that exist", () => {
    for (const versions of [exercise.easier, exercise.harder]) {
      expect(versions.length).toBeGreaterThanOrEqual(1);
      expect(versions.length).toBeLessThanOrEqual(3);
      for (const version of versions) expect(resolves(version, identifier), JSON.stringify(version)).toBe(true);
    }
  });

  test("cites only known sources", () => {
    for (const source of exercise.sources ?? []) expect(SOURCES.has(source), source).toBe(true);
  });

  test("draws its movement on the floor or on its prop, inside the frame", () => {
    const { figure } = exercise;
    expect(figure.poses.length).toBeGreaterThanOrEqual(1);
    expect(figure.poses.length).toBeLessThanOrEqual(4);
    if (figure.poses.length > 1) {
      expect(figure.duration).toBeGreaterThanOrEqual(1);
      expect(figure.duration).toBeLessThanOrEqual(6);
    }
    const surfaces = [
      90,
      ...figure.props.flatMap((prop) =>
        prop.kind === "step" || prop.kind === "table" ? [90 - prop.height] : prop.kind === "chair" ? [70] : [],
      ),
    ];
    figure.poses.forEach((pose, index) => {
      const bound = figureBound(pose, figure.facing);
      const label = `pose ${index}: ${JSON.stringify(bound)}`;
      expect(
        surfaces.some((surface) => Math.abs(bound.bottom - surface) <= 2),
        label,
      ).toBe(true);
      expect(bound.left, label).toBeGreaterThanOrEqual(0);
      expect(bound.right, label).toBeLessThanOrEqual(100);
      expect(bound.top, label).toBeGreaterThanOrEqual(0);
    });
  });
});
