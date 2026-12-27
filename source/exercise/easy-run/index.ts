import type { Leg, Limb, Pose } from "@sharadox/training-web-library/movement-figure/type";
import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseGround } from "@sharadox/micael-pires-web-library/pose-ground";

const stride = (front: "near" | "far", lean: number, reach: number): Pose => {
  const forward: Leg = { upper: reach, lower: 5, foot: 95 };
  const back: Leg = { upper: -20, lower: -75, foot: 10 };
  const swingForward: Limb = { upper: 35, lower: 130 };
  const swingBack: Limb = { upper: -35, lower: 45 };
  return poseGround(
    {
      hip: { x: 50, y: 54 },
      torso: lean,
      head: 178,
      arm: front === "near" ? { near: swingBack, far: swingForward } : { near: swingForward, far: swingBack },
      leg: front === "near" ? { near: forward, far: back } : { near: back, far: forward },
    },
    "right",
  );
};

/**
 * Easy run: continuous running at a talking pace, the base of endurance for life and for sport.
 *
 * @example
 * EASY_RUN.title.pt; // "Corrida Fácil"
 */
export const EASY_RUN: TrainingExercise = {
  identifier: "easy-run",
  title: { en: "Easy Run", pt: "Corrida Fácil" },
  description: {
    en: "Continuous running at a relaxed, talking pace. It builds the heart and lungs and the endurance to not get tired easily, with a low enough effort to recover from by the next day.",
    pt: "Corrida contínua a um ritmo descontraído, a conseguir conversar. Desenvolve o coração e os pulmões e a resistência para não te cansares facilmente, com um esforço baixo o suficiente para recuperares até ao dia seguinte.",
  },
  category: "cardio",
  qualities: ["cardio", "endurance"],
  muscles: {
    primary: ["heart-and-lungs", "calves", "quadriceps"],
    secondary: ["glutes", "hamstrings", "foot", "tibialis"],
  },
  equipment: ["outdoors"],
  measure: "minutes",
  perSide: false,
  steps: [
    {
      en: "Walk briskly for five minutes first, on a soft, flat route: park paths, dirt tracks, grass or a running track.",
      pt: "Caminha depressa durante cinco minutos primeiro, num percurso macio e plano: caminhos de parque, de terra, relva ou uma pista.",
    },
    {
      en: "Start running slower than feels necessary, with short, quick, quiet steps and relaxed shoulders and hands.",
      pt: "Começa a correr mais devagar do que parece necessário, com passos curtos, rápidos e silenciosos e os ombros e as mãos descontraídos.",
    },
    {
      en: "Hold a pace where you can talk in full sentences, an effort of 3 to 4 out of 10, for the minutes the plan sets.",
      pt: "Mantém um ritmo em que consegues falar por frases completas, um esforço de 3 a 4 em 10, durante os minutos que o plano indica.",
    },
    {
      en: "Finish by walking for a few minutes, and note the run (time and how the knees felt) in the application.",
      pt: "Termina a caminhar durante alguns minutos e regista a corrida (tempo e como se sentiram os joelhos) na aplicação.",
    },
  ],
  mistakes: [
    {
      en: "Every run turning into a race against yesterday: easy means easy; speed comes later from strides, not from easy runs.",
      pt: "Cada corrida transformar-se numa corrida contra o dia anterior: fácil é fácil; a velocidade vem mais tarde com as acelerações, não das corridas fáceis.",
    },
    {
      en: "Adding minutes because you feel great: the heart adapts faster than tendons; keep to the plan's 10% weekly limit.",
      pt: "Acrescentar minutos por te sentires ótimo: o coração adapta-se mais depressa do que os tendões; respeita o limite de 10% por semana do plano.",
    },
    {
      en: "Heavy heel strikes far ahead of the body: shorten the step, land softly under the hips.",
      pt: "Pousar o calcanhar com força muito à frente do corpo: encurta o passo e pousa suavemente por baixo da anca.",
    },
  ],
  breathing: {
    en: "Relaxed, rhythmic breathing; the talk test is your speed limit.",
    pt: "Respiração descontraída e ritmada; o teste da conversa é o teu limite de velocidade.",
  },
  easier: [{ exercise: "walk-run" }, { exercise: "brisk-walk" }],
  harder: [
    { exercise: "strides" },
    {
      text: {
        en: "A few more minutes each week, never more than 10% over the last normal week.",
        pt: "Mais alguns minutos por semana, nunca mais de 10% acima da última semana normal.",
      },
    },
  ],
  kneeNote: {
    en: "Soft, flat surfaces, short quick steps and no downhill running early on. Knees that ache up to 3 out of 10 and are fine by the next morning are adapting; sharp or growing pain, swelling, or pain that is still there the next day means go back to walk–run and rest a day.",
    pt: "Pisos macios e planos, passos curtos e rápidos e nada de correr a descer no início. Joelhos com desconforto até 3 em 10 que estejam bem na manhã seguinte estão a adaptar-se; dor aguda ou a aumentar, inchaço ou dor que ainda se mantém no dia seguinte significam voltar a andar e correr alternado e descansar um dia.",
  },
  figure: {
    facing: "right",
    duration: 1,
    props: [{ kind: "floor" }, { kind: "path", from: { x: 5, y: 90 }, to: { x: 95, y: 90 } }],
    highlight: ["near-shoulder", "near-knee"],
    poses: [stride("near", 172, 30), stride("far", 172, 30)],
  },
  sources: ["nielsen-2014", "world-health-organization-2020"],
};
