import type { HealthDay } from "@sharadox/micael-pires-web-library/health-day/type";

/**
 * A day with nothing recorded yet, ready for its first change.
 *
 * @example
 * emptyHealthDay("2026-12-28").training.runs; // []
 */
export function emptyHealthDay(date: string): HealthDay {
  return {
    version: 1,
    date,
    training: { date, sessions: {}, runs: [] },
    nutrition: { date, meals: {}, habits: {} },
  };
}
