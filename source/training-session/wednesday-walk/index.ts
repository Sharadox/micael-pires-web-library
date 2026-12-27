import type { Session } from "@sharadox/training-web-library/program/type";
import type { TrainingLocale } from "@sharadox/micael-pires-web-library/exercise/type";

/**
 * Wednesday's walk: thirty brisk minutes outdoors, away from the screen, before work.
 *
 * @example
 * WEDNESDAY_WALK.minutes; // 30
 */
export const WEDNESDAY_WALK: Session<TrainingLocale> = {
  identifier: "wednesday-walk",
  kind: "run",
  title: { en: "Brisk Walk", pt: "Caminhada Rápida" },
  description: {
    en: "Thirty minutes of walking fast enough to breathe a little harder but still talk. It adds the gentle aerobic minutes the week needs to reach the health guidelines, and breaks up a day of sitting.",
    pt: "Trinta minutos a andar depressa o suficiente para respirar um pouco mais forte mas ainda falar. Junta os minutos aeróbios suaves de que a semana precisa para chegar às recomendações de saúde e quebra um dia sentado.",
  },
  startsAt: "13:15",
  minutes: 30,
  blocks: [
    {
      identifier: "walk",
      title: { en: "Walk", pt: "Caminhada" },
      description: {
        en: "One brisk walk, ideally in daylight, before work at 14:00. Leave the phone in your pocket.",
        pt: "Uma caminhada rápida, de preferência com luz do dia, antes do trabalho às 14:00. Deixa o telemóvel no bolso.",
      },
      format: "straight",
      items: [{ exercise: "brisk-walk", dose: { sets: 1, amount: 30, rest: 0, runShare: 0 } }],
    },
  ],
};
