import type { Dose } from "@sharadox/training-web-library/program/type";
import type { PhaseDose, PhaseDoseOptions } from "@sharadox/micael-pires-web-library/phase-dose/type";

/**
 * The dose of a phase that does without the exercise (another version takes its place): no sets. The interface
 * leaves such an exercise out of that phase's session.
 */
export const NOT_THIS_PHASE: Dose = Object.freeze({ sets: 0, amount: 0, rest: 0 });

/** The share of the volume a deload week keeps. */
const DELOAD_SHARE = 0.6;

const lower = (amount: number) => Math.max(1, Math.round(amount * DELOAD_SHARE));

/** A deload of a dose: about 60% of the volume (fewer sets from three up, else less of each), one more in reserve. */
const deload = (dose: Dose): Dose => {
  const lighter: Dose =
    dose.sets >= 3
      ? { ...dose, sets: lower(dose.sets) }
      : {
          ...dose,
          amount: typeof dose.amount === "number" ? lower(dose.amount) : [lower(dose.amount[0]), lower(dose.amount[1])],
        };
  return dose.reserve === undefined ? lighter : { ...lighter, reserve: dose.reserve + 1 };
};

/**
 * A dose for every phase of the plan from the doses of its three training phases: each deload week after a phase
 * keeps the same exercise at about 60% of its volume (three sets or more lose sets; fewer keep their sets and do less
 * in each) with one more repetition in reserve. A phase without a dose gets `NOT_THIS_PHASE`, so one place of a
 * session can name a different exercise version per phase.
 *
 * @example
 * phaseDose({ foundation: { sets: 2, amount: [8, 12], rest: 90, reserve: 3 } })["foundation-deload"];
 * // { sets: 2, amount: [5, 7], rest: 90, reserve: 4 }
 */
export function phaseDose({ foundation, build, strengthEndurance }: PhaseDoseOptions): PhaseDose {
  const pair = (dose: Dose | undefined) => (dose ? [dose, deload(dose)] : [NOT_THIS_PHASE, NOT_THIS_PHASE]);
  const [foundationDose, foundationDeload] = pair(foundation) as [Dose, Dose];
  const [buildDose, buildDeload] = pair(build) as [Dose, Dose];
  const [strengthDose, strengthDeload] = pair(strengthEndurance) as [Dose, Dose];
  return {
    foundation: foundationDose,
    "foundation-deload": foundationDeload,
    build: buildDose,
    "build-deload": buildDeload,
    "strength-endurance": strengthDose,
    "strength-endurance-deload": strengthDeload,
  };
}
