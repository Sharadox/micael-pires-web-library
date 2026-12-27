import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const ARM_TO_WALL = (y: number) => ({ to: { x: 57, y }, bend: "clockwise" }) as const;
const FREE_LEG = { upper: -5, lower: -80, foot: 10 } as const;

/**
 * The single-leg calf raise on a step: the calf raise on one foot, slow both ways. The running-specific dose of calf
 * and Achilles strength.
 *
 * @example
 * SINGLE_LEG_CALF_RAISE.perSide; // true
 */
export const SINGLE_LEG_CALF_RAISE: TrainingExercise = {
  identifier: "single-leg-calf-raise",
  title: { en: "Single-Leg Calf Raise", pt: "Elevação de Gémeos a Uma Perna" },
  description: {
    en: "The calf raise on one foot, on the edge of a step, a hand on the wall for balance only. Each running stride lands on one leg with several times your body weight, so one-leg strength in the calf and Achilles tendon is what prepares the lower leg for more running.",
    pt: "A elevação de gémeos num só pé, na beira de um degrau, com uma mão na parede só para equilíbrio. Cada passada de corrida aterra numa perna com várias vezes o peso do corpo, por isso a força de uma perna nos gémeos e no tendão de Aquiles é o que prepara a perna para mais corrida.",
  },
  category: "legs",
  qualities: ["strength", "endurance", "balance"],
  muscles: { primary: ["calves"], secondary: ["foot", "tibialis", "glutes"] },
  equipment: ["step", "wall"],
  measure: "repetitions",
  perSide: true,
  steps: [
    {
      en: "Stand on the edge of a step on the ball of one foot, heel hanging off, the other foot hooked behind the ankle or held up.",
      pt: "Fica na beira de um degrau na planta de um pé, com o calcanhar de fora e o outro pé apoiado atrás do tornozelo ou no ar.",
    },
    {
      en: "Touch the wall lightly for balance, without pulling yourself up with the arm.",
      pt: "Toca na parede levemente para te equilibrares, sem te puxares para cima com o braço.",
    },
    {
      en: "Rise as high as you can for two seconds, pressing through the big toe, and pause one second.",
      pt: "Sobe o mais alto que conseguires durante dois segundos, a empurrar com o dedo grande, e faz uma pausa de um segundo.",
    },
    {
      en: "Lower for three seconds until the heel is a little below the step; do every repetition on one leg, then switch.",
      pt: "Desce durante três segundos até o calcanhar ficar um pouco abaixo do degrau; faz todas as repetições numa perna e depois troca.",
    },
  ],
  mistakes: [
    {
      en: "Pulling up with the hand on the wall: use one fingertip; the calf must do the lifting.",
      pt: "Puxar-te com a mão na parede: usa só a ponta de um dedo; quem sobe é o gémeo.",
    },
    {
      en: "Rushing down: three seconds of lowering on every repetition, never a drop.",
      pt: "Descer à pressa: três segundos de descida em cada repetição, nunca deixar cair.",
    },
    {
      en: "The ankle rolling outward at the top: keep the weight over the big and second toes.",
      pt: "O tornozelo a rolar para fora lá em cima: mantém o peso sobre o dedo grande e o segundo dedo.",
    },
  ],
  breathing: {
    en: "Breathe out as you rise, breathe in as you lower.",
    pt: "Expira ao subir e inspira ao descer.",
  },
  easier: [{ exercise: "calf-raise" }],
  harder: [
    {
      text: {
        en: "Bent-knee version (the knee bent about 30 degrees throughout) for the deeper calf muscle, the soleus.",
        pt: "Versão com o joelho dobrado (uns 30 graus o tempo todo) para o músculo mais profundo do gémeo, o solear.",
      },
    },
    {
      text: {
        en: "A five-second lowering with a two-second pause at the bottom.",
        pt: "Uma descida de cinco segundos com uma pausa de dois segundos em baixo.",
      },
    },
  ],
  kneeNote: {
    en: "The standing knee stays straight but soft. Strong calves let the lower leg, not the knee, absorb landing forces when you run. If the old tendon along the foot or shin speaks up, go back to two feet. Mild discomfort up to 3 out of 10 that settles by the next morning is acceptable; sharp or growing pain means stop.",
    pt: "O joelho de apoio fica esticado mas sem trancar. Gémeos fortes deixam a perna, e não o joelho, absorver o impacto ao correr. Se o antigo tendão ao longo do pé ou da canela se queixar, volta aos dois pés. Um desconforto ligeiro até 3 em 10 que passa até à manhã seguinte é aceitável; dor aguda ou a aumentar significa parar.",
  },
  figure: {
    facing: "right",
    duration: 5,
    props: [{ kind: "floor" }, { kind: "step", x: 42, width: 16, height: 10 }, { kind: "wall", x: 58 }],
    highlight: ["near-ankle"],
    poses: [
      poseReach(
        {
          hip: { x: 38, y: 45.5 },
          torso: 180,
          head: 180,
          arm: { near: ARM_TO_WALL(34), far: { upper: 5, lower: 5 } },
          leg: { near: { upper: 0, lower: 0, foot: 104.5 }, far: FREE_LEG },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 40.2, y: 39.1 },
          torso: 180,
          head: 180,
          arm: { near: ARM_TO_WALL(28), far: { upper: 5, lower: 5 } },
          leg: { near: { upper: 0, lower: 0, foot: 35 }, far: FREE_LEG },
        },
        "right",
      ),
    ],
  },
  sources: ["lauersen-2014", "silbernagel-2007"],
};
