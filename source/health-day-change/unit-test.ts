import { expect, test } from "vitest";
import { emptyHealthDay } from "@sharadox/micael-pires-web-library/health-day";
import {
  addRun,
  removeRun,
  setBody,
  setHabit,
  setMeal,
  setSessionDone,
  setSessionRating,
  setSetAmount,
  setSetDone,
} from "@sharadox/micael-pires-web-library/health-day-change";

const day = emptyHealthDay("2026-12-28");

test("a set is ticked in its place, the sets before it filled in as not done", () => {
  const ticked = setSetDone(day, "push-a", "push-up", 2, true);
  expect(ticked.training.sessions["push-a"]).toEqual({
    done: false,
    sets: { "push-up": [{ done: false }, { done: false }, { done: true }] },
  });
  const unticked = setSetDone(ticked, "push-a", "push-up", 2, false);
  expect(unticked.training.sessions["push-a"]!.sets["push-up"]![2]).toEqual({ done: false });
  expect(day.training.sessions).toEqual({});
});

test("an amount is typed, kept with its set, and cleared with null", () => {
  const typed = setSetAmount(setSetDone(day, "push-a", "push-up", 0, true), "push-a", "push-up", 0, 11);
  expect(typed.training.sessions["push-a"]!.sets["push-up"]).toEqual([{ done: true, amount: 11 }]);
  expect(setSetAmount(typed, "push-a", "push-up", 0, null).training.sessions["push-a"]!.sets["push-up"]).toEqual([
    { done: true },
  ]);
});

test("a session is marked done, rated for pain and effort, and the ratings cleared", () => {
  const done = setSessionDone(day, "push-a", true);
  expect(done.training.sessions["push-a"]).toEqual({ done: true, sets: {} });
  const rated = setSessionRating(setSessionRating(done, "push-a", "pain", 5), "push-a", "effort", 7);
  expect(rated.training.sessions["push-a"]).toMatchObject({ pain: 5, effort: 7 });
  expect(setSessionRating(rated, "push-a", "pain", null).training.sessions["push-a"]!.pain).toBeUndefined();
});

test("runs are added and removed", () => {
  const two = addRun(addRun(day, { meters: 3000, seconds: 1200 }), { meters: 1000, seconds: 400 });
  expect(two.training.runs).toHaveLength(2);
  expect(removeRun(two, 0).training.runs).toEqual([{ meters: 1000, seconds: 400 }]);
});

test("meals, habits and body measurements", () => {
  const eaten = setMeal(day, "breakfast", { recipe: "porridge", servings: 1, done: true });
  expect(eaten.nutrition.meals.breakfast).toEqual({ recipe: "porridge", servings: 1, done: true });
  expect(setHabit(day, "water", true).nutrition.habits).toEqual({ water: true });
  const measured = setBody(day, { weightKilograms: 70 });
  expect(measured.body).toEqual({ weightKilograms: 70 });
  expect(setBody(measured, { waistCentimeters: 80 }).body).toEqual({ weightKilograms: 70, waistCentimeters: 80 });
});
