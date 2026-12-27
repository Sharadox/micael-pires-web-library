import type { Session } from "@sharadox/training-web-library/program/type";
import type { TrainingLocale } from "@sharadox/micael-pires-web-library/exercise/type";

/**
 * Saturday's walk: thirty brisk minutes outdoors, away from the screen, up a hill if there is one.
 *
 * @example
 * SATURDAY_WALK.minutes; // 30
 */
export const SATURDAY_WALK: Session<TrainingLocale> = {
  identifier: "saturday-walk",
  kind: "run",
  title: { en: "Hill Walk", pt: "Caminhada com Subidas" },
  description: {
    en: "Thirty minutes of walking fast enough to breathe a little harder but still talk. It adds the gentle aerobic minutes the week needs to reach the health guidelines, and breaks up a day of sitting.",
    pt: "Trinta minutos a andar depressa o suficiente para respirar um pouco mais forte mas ainda falar. Junta os minutos aeróbios suaves de que a semana precisa para chegar às recomendações de saúde e quebra um dia sentado.",
  },
  startsAt: "10:00",
  minutes: 30,
  blocks: [
    {
      identifier: "walk",
      title: { en: "Walk", pt: "Caminhada" },
      description: {
        en: "A brisk walk with some uphill, which works the heart and the backs of the legs without the impact of running. Walk the downhills slowly, with short steps.",
        pt: "Uma caminhada rápida com algumas subidas, que trabalha o coração e a parte de trás das pernas sem o impacto da corrida. Desce devagar, com passos curtos.",
      },
      format: "straight",
      items: [{ exercise: "hill-walk", dose: { sets: 1, amount: 30, rest: 0, runShare: 0 } }],
    },
  ],
};
