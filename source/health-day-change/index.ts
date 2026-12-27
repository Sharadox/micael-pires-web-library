import type { SessionRecord, SetRecord, RunRecord } from "@sharadox/training-web-library/training-record/type";
import type { MealRecord } from "@sharadox/nutrition-web-library/nutrition-record/type";
import type { BodyRecord, HealthDay } from "@sharadox/micael-pires-web-library/health-day/type";

const NO_SESSION: SessionRecord = { done: false, sets: {} };

const withSession = (day: HealthDay, session: string, change: (record: SessionRecord) => SessionRecord): HealthDay => ({
  ...day,
  training: {
    ...day.training,
    sessions: { ...day.training.sessions, [session]: change(day.training.sessions[session] ?? NO_SESSION) },
  },
});

const withSet = (
  day: HealthDay,
  session: string,
  exercise: string,
  index: number,
  change: (set: SetRecord) => SetRecord,
): HealthDay =>
  withSession(day, session, (record) => {
    const sets = [...(record.sets[exercise] ?? [])];
    while (sets.length <= index) sets.push({ done: false });
    sets[index] = change(sets[index]!);
    return { ...record, sets: { ...record.sets, [exercise]: sets } };
  });

/**
 * Ticks or unticks one set of an exercise in a session (the sets before it are kept, or added as not done).
 *
 * @example
 * setSetDone(day, "push-a", "push-up", 0, true);
 */
export function setSetDone(day: HealthDay, session: string, exercise: string, index: number, done: boolean): HealthDay {
  return withSet(day, session, exercise, index, (set) => ({ ...set, done }));
}

/**
 * Keeps what was actually done in one set (repetitions, seconds…), or forgets it with `null`.
 *
 * @example
 * setSetAmount(day, "push-a", "push-up", 0, 11);
 */
export function setSetAmount(
  day: HealthDay,
  session: string,
  exercise: string,
  index: number,
  amount: number | null,
): HealthDay {
  return withSet(day, session, exercise, index, (set) => {
    const { done } = set;
    return amount === null ? { done } : { done, amount };
  });
}

/**
 * Marks a whole session done or not.
 *
 * @example
 * setSessionDone(day, "push-a", true);
 */
export function setSessionDone(day: HealthDay, session: string, done: boolean): HealthDay {
  return withSession(day, session, (record) => ({ ...record, done }));
}

/**
 * Keeps a session's pain (0–10) or effort (1–10), or forgets it with `null`.
 *
 * @example
 * setSessionRating(day, "push-a", "pain", 2);
 */
export function setSessionRating(
  day: HealthDay,
  session: string,
  rating: "pain" | "effort",
  value: number | null,
): HealthDay {
  return withSession(day, session, (record) => {
    const next = { ...record };
    if (value === null) delete next[rating];
    else next[rating] = value;
    return next;
  });
}

/**
 * Adds a run as it went.
 *
 * @example
 * addRun(day, { meters: 3000, seconds: 1200 });
 */
export function addRun(day: HealthDay, run: RunRecord): HealthDay {
  return { ...day, training: { ...day.training, runs: [...day.training.runs, run] } };
}

/**
 * Removes the day's run at a place.
 *
 * @example
 * removeRun(day, 0);
 */
export function removeRun(day: HealthDay, index: number): HealthDay {
  return { ...day, training: { ...day.training, runs: day.training.runs.filter((_, place) => place !== index) } };
}

/**
 * Keeps what was chosen and eaten at a meal slot.
 *
 * @example
 * setMeal(day, "breakfast", { recipe: "porridge", servings: 1, done: true });
 */
export function setMeal(day: HealthDay, slot: string, meal: MealRecord): HealthDay {
  return { ...day, nutrition: { ...day.nutrition, meals: { ...day.nutrition.meals, [slot]: meal } } };
}

/**
 * Ticks or unticks a daily habit.
 *
 * @example
 * setHabit(day, "water", true);
 */
export function setHabit(day: HealthDay, habit: string, done: boolean): HealthDay {
  return { ...day, nutrition: { ...day.nutrition, habits: { ...day.nutrition.habits, [habit]: done } } };
}

/**
 * Adds body measurements to the day's (a new value replaces the day's old one).
 *
 * @example
 * setBody(day, { weightKilograms: 70 });
 */
export function setBody(day: HealthDay, body: BodyRecord): HealthDay {
  return { ...day, body: { ...day.body, ...body } };
}
