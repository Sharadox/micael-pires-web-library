import { doseFor } from "@sharadox/training-web-library/dose-for";
import type { Block, Dose, Phase, Program, Session } from "@sharadox/training-web-library/program/type";

/** One place of an exercise in the week: its day, session and block, and its dose in each phase that does it. */
export type ExercisePlace<Locale extends string> = {
  weekday: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  session: Session<Locale>;
  block: Block<Locale>;
  doses: { phase: Phase<Locale>; dose: Dose }[];
};

/**
 * Every place an exercise appears in a program's week, in order, with its dose per phase (phases where it has no sets
 * are left out, and so is a place no phase uses).
 *
 * @example
 * exercisePlaces(program, "push-up")[0].doses; // [{ phase: foundation, dose: { sets: 3, … } }, …]
 */
export function exercisePlaces<Locale extends string>(
  program: Program<Locale>,
  exercise: string,
): ExercisePlace<Locale>[] {
  return program.week.flatMap((day) =>
    day.sessions.flatMap((session) =>
      session.blocks.flatMap((block) =>
        block.items
          .filter((item) => item.exercise === exercise)
          .map((item) => ({
            weekday: day.weekday,
            session,
            block,
            doses: program.phases
              .map((phase) => ({ phase, dose: doseFor(item, phase) }))
              .filter(({ dose }) => dose.sets > 0),
          }))
          .filter((place) => place.doses.length > 0),
      ),
    ),
  );
}
