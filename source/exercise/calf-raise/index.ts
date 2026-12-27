import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const STRAIGHT_ARM_TO_WALL = (y: number) => ({ to: { x: 57, y }, bend: "clockwise" }) as const;

/**
 * The calf raise on a step: rise onto the balls of both feet and lower the heels below the step, slowly. Calf and
 * Achilles strength for running.
 *
 * @example
 * CALF_RAISE.equipment; // ["step", "wall"]
 */
export const CALF_RAISE: TrainingExercise = {
  identifier: "calf-raise",
  title: { en: "Calf Raise on a Step", pt: "Elevação de Gémeos no Degrau" },
  description: {
    en: "With the balls of your feet on the edge of a step and a hand on the wall, you rise onto your toes and lower your heels slowly below the step. Strong calves and Achilles tendons absorb much of each running stride's impact, so this protects the feet, shins and knees as running grows.",
    pt: "Com a planta dos pés na beira de um degrau e uma mão na parede, sobes nas pontas dos pés e desces os calcanhares devagar até abaixo do degrau. Gémeos e tendões de Aquiles fortes absorvem grande parte do impacto de cada passada, por isso isto protege os pés, as canelas e os joelhos à medida que a corrida aumenta.",
  },
  category: "legs",
  qualities: ["strength", "endurance", "balance"],
  muscles: { primary: ["calves"], secondary: ["foot", "tibialis"] },
  equipment: ["step", "wall"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Stand with the balls of both feet on the edge of a stable step, heels hanging off, one hand on a wall or banister.",
      pt: "Põe a planta dos dois pés na beira de um degrau estável, com os calcanhares de fora, e uma mão numa parede ou num corrimão.",
    },
    {
      en: "Rise onto your toes for about two seconds, as high as you can, keeping your knees straight but not locked.",
      pt: "Sobe nas pontas dos pés durante cerca de dois segundos, o mais alto que conseguires, com os joelhos esticados mas não trancados.",
    },
    {
      en: "Pause one second at the top, weight over the big and second toes rather than rolling outward.",
      pt: "Faz uma pausa de um segundo em cima, com o peso sobre o dedo grande e o segundo dedo, sem rolar para fora.",
    },
    {
      en: "Lower for three seconds until your heels are a little below the step and you feel a gentle stretch, then rise again.",
      pt: "Desce durante três segundos até os calcanhares ficarem um pouco abaixo do degrau e sentires um alongamento suave, e volta a subir.",
    },
  ],
  mistakes: [
    {
      en: "Bouncing at the bottom: lower slowly and pause; the slow lowering is what strengthens the tendon.",
      pt: "Fazer ressalto em baixo: desce devagar e faz uma pausa; é a descida lenta que fortalece o tendão.",
    },
    {
      en: "Rolling onto the little toes: keep the pressure on the big toe side all the way up.",
      pt: "Rolar para os dedos pequenos: mantém a pressão do lado do dedo grande durante toda a subida.",
    },
    {
      en: "Half repetitions: use the full range, from the stretch below the step to as high as you can go.",
      pt: "Repetições a meio: usa a amplitude toda, do alongamento abaixo do degrau até ao ponto mais alto.",
    },
  ],
  breathing: {
    en: "Breathe out as you rise, breathe in as you lower.",
    pt: "Expira ao subir e inspira ao descer.",
  },
  easier: [
    {
      text: {
        en: "Do it on the flat floor, heels only down to the floor, holding the wall.",
        pt: "Faz no chão plano, a descer os calcanhares só até ao chão, apoiado na parede.",
      },
    },
  ],
  harder: [{ exercise: "single-leg-calf-raise" }],
  kneeNote: {
    en: "The knees stay straight but soft and hardly work; strong calves take impact away from the knees when you run. If the old tendon along the foot or shin speaks up, rise lower and slower. Mild discomfort up to 3 out of 10 that settles by the next morning is acceptable; sharp or growing pain means stop.",
    pt: "Os joelhos ficam esticados mas sem trancar e quase não trabalham; gémeos fortes tiram impacto aos joelhos quando corres. Se o antigo tendão ao longo do pé ou da canela se queixar, sobe menos e mais devagar. Um desconforto ligeiro até 3 em 10 que passa até à manhã seguinte é aceitável; dor aguda ou a aumentar significa parar.",
  },
  figure: {
    facing: "right",
    duration: 4,
    props: [{ kind: "floor" }, { kind: "step", x: 42, width: 16, height: 10 }, { kind: "wall", x: 58 }],
    highlight: ["near-ankle"],
    poses: [
      poseReach(
        {
          hip: { x: 38, y: 45.5 },
          torso: 180,
          head: 180,
          arm: { near: STRAIGHT_ARM_TO_WALL(34), far: { upper: 5, lower: 5 } },
          leg: { near: { upper: 0, lower: 0, foot: 104.5 }, far: { upper: 0, lower: 0, foot: 104.5 } },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 40.2, y: 39.1 },
          torso: 180,
          head: 180,
          arm: { near: STRAIGHT_ARM_TO_WALL(28), far: { upper: 5, lower: 5 } },
          leg: { near: { upper: 0, lower: 0, foot: 35 }, far: { upper: 0, lower: 0, foot: 35 } },
        },
        "right",
      ),
    ],
  },
  sources: ["lauersen-2014", "silbernagel-2007"],
};
