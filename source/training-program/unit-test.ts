import { describe, expect, test } from "vitest";
import { doseFor } from "@sharadox/training-web-library/dose-for";
import type { Dose, Session } from "@sharadox/training-web-library/program/type";
import { rampCheck } from "@sharadox/training-web-library/ramp-check";
import { runningRamp } from "@sharadox/training-web-library/running-ramp";
import { EXERCISES } from "@sharadox/micael-pires-web-library/exercise-list";
import type { TrainingLocale, TrainingText } from "@sharadox/micael-pires-web-library/exercise/type";
import { TRAINING_PROGRAM } from "@sharadox/micael-pires-web-library/training-program";

const BY_IDENTIFIER = new Map(EXERCISES.map((exercise) => [exercise.identifier, exercise]));
const SESSIONS = TRAINING_PROGRAM.week.flatMap((day) => day.sessions);
const PHASES = TRAINING_PROGRAM.phases;
const STRENGTH = new Set(["push", "pull", "legs"]);
/** Exercises that count as moderate (or harder) aerobic activity for the WHO guidelines. */
const AEROBIC = new Set(["brisk-walk", "hill-walk", "walk-run", "easy-run", "strides", "shadow-boxing"]);

const isComplete = (text: TrainingText) =>
  (["en", "pt"] as const satisfies readonly TrainingLocale[]).every((locale) => text[locale].trim().length > 1);
const minutesOf = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
const low = (dose: Dose) => (typeof dose.amount === "number" ? dose.amount : dose.amount[0]);
const middle = (dose: Dose) => (typeof dose.amount === "number" ? dose.amount : (dose.amount[0] + dose.amount[1]) / 2);
const items = (session: Session<TrainingLocale>) => session.blocks.flatMap((block) => block.items);
/** Aerobic minutes of a week in a phase: every session but the optional rest day, at the low end of each range. */
const aerobicMinutes = (phase: { identifier: string }) =>
  SESSIONS.filter((session) => session.kind !== "rest")
    .flatMap(items)
    .filter((item) => AEROBIC.has(item.exercise))
    .reduce((total, item) => {
      const dose = doseFor(item, phase);
      const measure = BY_IDENTIFIER.get(item.exercise)?.measure;
      return total + (dose.sets * low(dose)) / (measure === "seconds" ? 60 : 1);
    }, 0);
/** The training volume of a session in a phase (its main block and finisher): sets × the middle of each amount. */
const volume = (session: Session<TrainingLocale>, phase: { identifier: string }) =>
  session.blocks
    .filter((block) => block.identifier === "main" || block.identifier === "finisher")
    .flatMap((block) => block.items)
    .reduce((total, item) => {
      const dose = doseFor(item, phase);
      return total + dose.sets * middle(dose);
    }, 0);

test("has seven days, Monday to Sunday, in the agreed order of sessions", () => {
  expect(TRAINING_PROGRAM.week.map((day) => day.weekday)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  expect(TRAINING_PROGRAM.week.map((day) => day.sessions.map((session) => session.kind).join("+"))).toEqual([
    "push+run",
    "pull+mobility+run",
    "legs+mobility+run",
    "push+run",
    "pull+run",
    "legs+run+run",
    "rest",
  ]);
  expect(isComplete(TRAINING_PROGRAM.title) && isComplete(TRAINING_PROGRAM.description)).toBe(true);
  for (const day of TRAINING_PROGRAM.week) expect(isComplete(day.title)).toBe(true);
});

test("has six phases covering weeks 1 to 15 without a gap, a deload after each training phase", () => {
  expect(PHASES.map((phase) => [phase.identifier, phase.weeks, phase.deload])).toEqual([
    ["foundation", [1, 4], false],
    ["foundation-deload", [5, 5], true],
    ["build", [6, 9], false],
    ["build-deload", [10, 10], true],
    ["strength-endurance", [11, 14], false],
    ["strength-endurance-deload", [15, 15], true],
  ]);
  for (const phase of PHASES) expect(isComplete(phase.title) && isComplete(phase.description)).toBe(true);
});

test("starts the strength sessions at 05:00, keeps every session awake and apart, and the mornings near an hour", () => {
  expect(new Set(SESSIONS.map((session) => session.identifier)).size).toBe(SESSIONS.length);
  for (const day of TRAINING_PROGRAM.week) {
    let free = minutesOf("04:30");
    for (const session of day.sessions) {
      expect(session.startsAt).toMatch(/^([01]\d|2[0-3]):[0-5]\d$/);
      if (STRENGTH.has(session.kind)) expect(session.startsAt).toBe("05:00");
      const start = minutesOf(session.startsAt);
      expect(start, session.identifier).toBeGreaterThanOrEqual(free);
      free = start + session.minutes;
      expect(free, session.identifier).toBeLessThanOrEqual(minutesOf("19:00"));
      const outsideWork = free <= minutesOf("14:00") || start >= minutesOf("18:00");
      expect(outsideWork, session.identifier).toBe(true);
    }
    const morning = day.sessions.filter((session) => minutesOf(session.startsAt) < minutesOf("07:00"));
    expect(morning.reduce((total, session) => total + session.minutes, 0)).toBeLessThanOrEqual(75);
  }
});

describe.each(SESSIONS.map((session) => [session.identifier, session] as const))("%s", (_, session) => {
  test("has its texts in both languages and the strength day's four blocks", () => {
    expect(isComplete(session.title) && isComplete(session.description)).toBe(true);
    for (const block of session.blocks) expect(isComplete(block.title) && isComplete(block.description)).toBe(true);
    for (const item of items(session)) if (item.note) expect(isComplete(item.note)).toBe(true);
    if (STRENGTH.has(session.kind)) {
      expect(session.blocks.map((block) => [block.identifier, block.format])).toEqual([
        ["warm-up", "straight"],
        ["main", "straight"],
        ["finisher", "circuit"],
        ["cool-down", "straight"],
      ]);
      expect(session.minutes).toBeGreaterThanOrEqual(35);
      expect(session.minutes).toBeLessThanOrEqual(50);
    }
  });

  test("names each exercise once, since the checklist keeps one list of sets per exercise", () => {
    const names = items(session).map((item) => item.exercise);
    expect(names.filter((name, index) => names.indexOf(name) !== index)).toEqual([]);
  });

  test("names only exercises of the plan, with a sensible dose in every phase", () => {
    for (const item of items(session)) {
      const exercise = BY_IDENTIFIER.get(item.exercise);
      expect(exercise, item.exercise).toBeDefined();
      for (const phase of PHASES) {
        const dose = doseFor(item, phase);
        if (dose.sets === 0) continue;
        const [floor, ceiling] = { repetitions: [1, 30], seconds: [5, 180], minutes: [1, 60], meters: [10, 10000] }[
          exercise?.measure ?? "repetitions"
        ] as [number, number];
        const amounts = typeof dose.amount === "number" ? [dose.amount] : dose.amount;
        for (const amount of amounts) {
          expect(amount, `${item.exercise} in ${phase.identifier}`).toBeGreaterThanOrEqual(floor);
          expect(amount, `${item.exercise} in ${phase.identifier}`).toBeLessThanOrEqual(ceiling);
        }
        expect(dose.sets).toBeLessThanOrEqual(10);
        if (dose.runShare !== undefined) expect(dose.runShare >= 0 && dose.runShare <= 1).toBe(true);
      }
    }
  });

  test("has something to do in every block of every phase, and circuits keep one number of rounds", () => {
    for (const phase of PHASES) {
      for (const block of session.blocks) {
        const sets = block.items.map((item) => doseFor(item, phase).sets).filter((count) => count > 0);
        expect(sets.length, `${block.identifier} in ${phase.identifier}`).toBeGreaterThan(0);
        if (block.format === "circuit") expect(new Set(sets).size).toBe(1);
      }
    }
  });

  test("lightens every deload week to about 60% of the phase before it", () => {
    if (!STRENGTH.has(session.kind)) return;
    PHASES.forEach((phase, index) => {
      if (!phase.deload) return;
      const before = PHASES[index - 1] as (typeof PHASES)[number];
      const ratio = volume(session, phase) / volume(session, before);
      expect(ratio, phase.identifier).toBeGreaterThanOrEqual(0.5);
      expect(ratio, phase.identifier).toBeLessThanOrEqual(0.75);
    });
  });
});

test("never raises weekly running more than 10% over the last normal week, through two whole rounds", () => {
  const weeks = runningRamp(TRAINING_PROGRAM, EXERCISES, 30);
  expect(rampCheck(weeks).filter((week) => week.flagged)).toEqual([]);
  expect(weeks[0]?.minutes).toBeGreaterThan(0);
});

test("starts with walk–run of at least 20 minutes, about a third of it running", () => {
  const foundation = PHASES[0] as (typeof PHASES)[number];
  const walkRuns = SESSIONS.flatMap(items).filter((item) => item.exercise === "walk-run");
  expect(walkRuns.length).toBeGreaterThan(0);
  for (const item of walkRuns) {
    const dose = doseFor(item, foundation);
    expect(dose.sets * low(dose)).toBeGreaterThanOrEqual(20);
    expect(dose.runShare).toBeCloseTo(1 / 3, 1);
  }
});

test("meets the WHO 2020 guidelines every week: 150+ aerobic minutes and strength on 2+ days", () => {
  const strengthDays = TRAINING_PROGRAM.week.filter((day) =>
    day.sessions.some((session) => STRENGTH.has(session.kind)),
  );
  expect(strengthDays.length).toBeGreaterThanOrEqual(2);
  for (const phase of PHASES) expect(aerobicMinutes(phase), phase.identifier).toBeGreaterThanOrEqual(150);
});
