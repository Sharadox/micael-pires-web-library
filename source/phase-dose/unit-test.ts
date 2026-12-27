import { expect, test } from "vitest";
import { NOT_THIS_PHASE, phaseDose } from "@sharadox/micael-pires-web-library/phase-dose";

test("gives each named phase its dose and the deload after it about 60% of the volume, an easier effort", () => {
  const dose = phaseDose({
    foundation: { sets: 2, amount: [8, 12], rest: 90, reserve: 3 },
    build: { sets: 3, amount: 10, rest: 90, reserve: 2 },
    strengthEndurance: { sets: 8, amount: 3, rest: 0, runShare: 0.4 },
  });
  expect(dose).toEqual({
    foundation: { sets: 2, amount: [8, 12], rest: 90, reserve: 3 },
    "foundation-deload": { sets: 2, amount: [5, 7], rest: 90, reserve: 4 },
    build: { sets: 3, amount: 10, rest: 90, reserve: 2 },
    "build-deload": { sets: 2, amount: 10, rest: 90, reserve: 3 },
    "strength-endurance": { sets: 8, amount: 3, rest: 0, runShare: 0.4 },
    "strength-endurance-deload": { sets: 5, amount: 3, rest: 0, runShare: 0.4 },
  });
});

test("marks the phases without a dose as not done (no sets), and never lowers an amount below one", () => {
  const dose = phaseDose({ build: { sets: 1, amount: 1, rest: 0 } });
  expect(dose.foundation).toBe(NOT_THIS_PHASE);
  expect(dose["foundation-deload"]).toBe(NOT_THIS_PHASE);
  expect(dose["build-deload"]).toEqual({ sets: 1, amount: 1, rest: 0 });
  expect(dose["strength-endurance"]).toEqual({ sets: 0, amount: 0, rest: 0 });
});
