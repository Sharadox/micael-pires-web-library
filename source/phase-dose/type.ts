import type { Dose } from "@sharadox/training-web-library/program/type";

/** The doses of the three training phases; a phase left out does without the exercise. */
export type PhaseDoseOptions = { foundation?: Dose; build?: Dose; strengthEndurance?: Dose };

/** A dose for every phase of the plan, deloads included, keyed by the phase's identifier. */
export type PhaseDose = Readonly<
  Record<
    "foundation" | "foundation-deload" | "build" | "build-deload" | "strength-endurance" | "strength-endurance-deload",
    Dose
  >
>;
