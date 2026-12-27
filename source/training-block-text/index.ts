import type { Block } from "@sharadox/training-web-library/program/type";
import type { TrainingLocale } from "@sharadox/micael-pires-web-library/exercise/type";

type BlockText = Pick<Block<TrainingLocale>, "identifier" | "title" | "description" | "format">;

/**
 * The identifier, title, description and format of the main block every strength session shares.
 *
 * @example
 * const main = { ...MAIN_BLOCK, items: [{ exercise: "push-up", dose: { sets: 3, amount: 8, rest: 90 } }] };
 */
export const MAIN_BLOCK: BlockText = {
  identifier: "main",
  title: { en: "Main", pt: "Principal" },
  description: {
    en: "Straight sets: all the sets of one exercise, resting between them, then the next. End each set with the repetitions in reserve shown, so the last repetition looks like the first.",
    pt: "Séries seguidas: todas as séries de um exercício, com descanso entre elas, e depois o seguinte. Acaba cada série com as repetições de reserva indicadas, para a última repetição sair igual à primeira.",
  },
  format: "straight",
};

/**
 * The identifier, title, description and format of the finisher circuit every strength session shares.
 *
 * @example
 * const finisher = { ...FINISHER_BLOCK, items: [] };
 */
export const FINISHER_BLOCK: BlockText = {
  identifier: "finisher",
  title: { en: "Finisher", pt: "Final" },
  description: {
    en: "A short circuit: one set of each exercise in a row, then rest, round after round. A steady pace builds the endurance that keeps your form when you are tired.",
    pt: "Um circuito curto: uma série de cada exercício seguida e depois o descanso, volta após volta. Um ritmo constante cria a resistência que mantém a técnica quando estás cansado.",
  },
  format: "circuit",
};
