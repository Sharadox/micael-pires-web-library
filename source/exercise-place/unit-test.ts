import { expect, test } from "vitest";
import { exercisePlaces } from "@sharadox/micael-pires-web-library/exercise-place";
import { PLAN } from "@sharadox/micael-pires-web-library/test-fixture/health-plan";

test("where an exercise appears in the week, with its dose in each phase that uses it", () => {
  const places = exercisePlaces(PLAN.program, "push-up");
  expect(places).toHaveLength(1);
  expect(places[0]!.weekday).toBe(1);
  expect(places[0]!.session.identifier).toBe("push-a");
  expect(places[0]!.block.identifier).toBe("main");
  expect(places[0]!.doses.map(({ phase, dose }) => [phase.identifier, dose.sets])).toEqual([
    ["base", 2],
    ["deload", 1],
  ]);
  expect(exercisePlaces(PLAN.program, "wall-push-up")).toEqual([]);
});

test("a phase without sets for it is left out", () => {
  const program = {
    ...PLAN.program,
    week: [
      {
        ...PLAN.program.week[0]!,
        sessions: [
          {
            ...PLAN.program.week[0]!.sessions[0]!,
            blocks: [
              {
                ...PLAN.program.week[0]!.sessions[0]!.blocks[1]!,
                items: [
                  {
                    exercise: "push-up",
                    dose: { base: { sets: 0, amount: 0, rest: 0 }, deload: { sets: 1, amount: 5, rest: 0 } },
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  };
  expect(exercisePlaces(program, "push-up")[0]!.doses.map(({ phase }) => phase.identifier)).toEqual(["deload"]);
});
