import type { Session } from "@sharadox/training-web-library/program/type";
import type { TrainingLocale } from "@sharadox/micael-pires-web-library/exercise/type";
import { phaseDose } from "@sharadox/micael-pires-web-library/phase-dose";
import { WALK_COOL_DOWN } from "@sharadox/micael-pires-web-library/training-block/walk-cool-down";
import { WALK_WARM_UP } from "@sharadox/micael-pires-web-library/training-block/walk-warm-up";

/**
 * Monday's easy run, after Push A: walk–run in the first phases, a short continuous easy run in the last.
 *
 * @example
 * MONDAY_RUN.kind; // "run"
 */
export const MONDAY_RUN: Session<TrainingLocale> = {
  identifier: "monday-run",
  kind: "run",
  title: { en: "Easy Run (Walk–Run)", pt: "Corrida Fácil (Andar e Correr)" },
  description: {
    en: "An easy run outdoors, at a pace you could hold a conversation at (effort 3–4 out of 10). Walk breaks are part of the plan, not a failure: they let the knees and tendons adapt while the heart and lungs get fitter.",
    pt: "Uma corrida fácil ao ar livre, a um ritmo em que conseguirias conversar (esforço 3 a 4 em 10). As pausas a andar fazem parte do plano, não são uma falha: deixam os joelhos e os tendões adaptarem-se enquanto o coração e os pulmões ganham forma.",
  },
  startsAt: "05:45",
  minutes: 35,
  blocks: [
    WALK_WARM_UP,
    {
      identifier: "main",
      title: { en: "Run", pt: "Corrida" },
      description: {
        en: "Each round is a little running, then walking, repeated. Soft ground (a dirt path, grass, a track) when you can, short quick steps, landing under your body, no downhill running yet.",
        pt: "Cada volta é um pouco a correr e depois a andar, repetido. Piso macio (um caminho de terra, relva, uma pista) quando puderes, passos curtos e rápidos, a aterrar debaixo do corpo, sem descidas a correr por agora.",
      },
      format: "straight",
      items: [
        {
          exercise: "walk-run",
          dose: phaseDose({
            foundation: { sets: 8, amount: 3, rest: 0, runShare: 1 / 3 },
            build: { sets: 6, amount: 4, rest: 0, runShare: 0.375 },
          }),
          note: {
            en: "Foundation: 1 minute running, 2 walking, 8 times. Build: 1½ minutes running, 2½ walking, 6 times.",
            pt: "Base: 1 minuto a correr e 2 a andar, 8 vezes. Construção: 1 minuto e meio a correr e 2 e meio a andar, 6 vezes.",
          },
        },
        {
          exercise: "easy-run",
          dose: phaseDose({ strengthEndurance: { sets: 1, amount: 10, rest: 0 } }),
          note: {
            en: "Ten minutes without stopping, only if the last two weeks were pain-free; otherwise repeat the Build walk–run.",
            pt: "Dez minutos sem parar, só se as últimas duas semanas foram sem dor; se não, repete o andar e correr da Construção.",
          },
        },
        {
          exercise: "hill-walk",
          dose: phaseDose({ strengthEndurance: { sets: 1, amount: 10, rest: 0, runShare: 0 } }),
          note: {
            en: "Keep walking briskly after the run, uphill if you can: the minutes still count for your heart.",
            pt: "Continua a andar a bom ritmo depois da corrida, a subir se puderes: estes minutos também contam para o coração.",
          },
        },
      ],
    },
    WALK_COOL_DOWN,
  ],
};
