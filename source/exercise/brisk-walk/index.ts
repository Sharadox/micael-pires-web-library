import type { Leg, Limb, Pose } from "@sharadox/training-web-library/movement-figure/type";
import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseGround } from "@sharadox/micael-pires-web-library/pose-ground";

const stride = (front: "near" | "far", lean: number, reach: number): Pose => {
  const forward: Leg = { upper: reach, lower: reach / 3, foot: 105 };
  const back: Leg = { upper: -15, lower: -30, foot: 65 };
  const swingForward: Limb = { upper: 25, lower: 50 };
  const swingBack: Limb = { upper: -25, lower: -10 };
  return poseGround(
    {
      hip: { x: 50, y: 54 },
      torso: lean,
      head: 180,
      arm: front === "near" ? { near: swingBack, far: swingForward } : { near: swingForward, far: swingBack },
      leg: front === "near" ? { near: forward, far: back } : { near: back, far: forward },
    },
    "right",
  );
};

/**
 * Brisk walk: walking fast enough to breathe harder but still talk, the gentlest way to build the heart and lungs.
 *
 * @example
 * BRISK_WALK.measure; // "minutes"
 */
export const BRISK_WALK: TrainingExercise = {
  identifier: "brisk-walk",
  title: { en: "Brisk Walk", pt: "Caminhada Rápida" },
  description: {
    en: "Walking outdoors at a pace that makes you breathe harder while you can still hold a conversation. It counts fully toward the weekly aerobic minutes, loads the legs gently, and breaks up a day of sitting.",
    pt: "Caminhar ao ar livre a um ritmo que te faz respirar mais depressa mas ainda te deixa conversar. Conta por inteiro para os minutos aeróbios da semana, dá uma carga suave às pernas e interrompe um dia sentado.",
  },
  category: "cardio",
  qualities: ["cardio", "endurance"],
  muscles: { primary: ["heart-and-lungs", "calves"], secondary: ["glutes", "quadriceps", "hamstrings", "tibialis"] },
  equipment: ["outdoors"],
  measure: "minutes",
  perSide: false,
  steps: [
    {
      en: "Wear comfortable, cushioned shoes and pick a flat route, ideally a park path, dirt track or promenade.",
      pt: "Calça sapatilhas confortáveis e com amortecimento e escolhe um percurso plano, de preferência um caminho de parque, de terra ou um passeio marítimo.",
    },
    {
      en: "Start with three minutes at an easy pace, then speed up until your breathing deepens.",
      pt: "Começa com três minutos a um ritmo fácil e depois acelera até a respiração ficar mais funda.",
    },
    {
      en: "Walk tall, eyes ahead, with short, quick steps landing under your body and arms swinging naturally from the shoulders.",
      pt: "Caminha direito, a olhar em frente, com passos curtos e rápidos que pousam por baixo do corpo e os braços a balançar naturalmente a partir dos ombros.",
    },
    {
      en: "Keep the effort at about 3 to 4 out of 10, where you can talk in sentences, and slow down for the last two minutes.",
      pt: "Mantém o esforço em cerca de 3 a 4 em 10, a conseguir falar por frases, e abranda nos últimos dois minutos.",
    },
  ],
  mistakes: [
    {
      en: "Overstriding, reaching far forward with the heel: take shorter, quicker steps instead to go faster.",
      pt: "Passos demasiado compridos, a esticar o calcanhar muito à frente: dá passos mais curtos e rápidos para andar mais depressa.",
    },
    {
      en: "Looking down at the phone: keep the head up and the phone away; enjoy the walk.",
      pt: "Andar a olhar para o telemóvel: mantém a cabeça levantada e o telemóvel guardado; aproveita a caminhada.",
    },
    {
      en: "Strolling so slowly that breathing doesn't change: walk as if you are a little late.",
      pt: "Passear tão devagar que a respiração não muda: caminha como se estivesses um pouco atrasado.",
    },
  ],
  breathing: {
    en: "Breathe deeply and rhythmically; you should be able to talk, but not sing.",
    pt: "Respira fundo e com ritmo; deves conseguir falar, mas não cantar.",
  },
  easier: [
    {
      text: {
        en: "A shorter walk (10 minutes) at a comfortable pace, building up by a few minutes a week.",
        pt: "Uma caminhada mais curta (10 minutos) a um ritmo confortável, aumentando uns minutos por semana.",
      },
    },
    { exercise: "marching" },
  ],
  harder: [{ exercise: "hill-walk" }, { exercise: "walk-run" }],
  kneeNote: {
    en: "Walking is kind to knees: choose soft, flat surfaces, short steps and cushioned shoes. Mild aching up to 3 out of 10 that is gone by the next morning is fine; sharp or growing knee pain means walk home and rest.",
    pt: "Caminhar é amigo dos joelhos: escolhe pisos macios e planos, passos curtos e sapatilhas com amortecimento. Um ligeiro desconforto até 3 em 10 que passe até à manhã seguinte é aceitável; dor aguda ou a aumentar no joelho significa voltar a casa a andar e descansar.",
  },
  figure: {
    facing: "right",
    duration: 1.2,
    props: [{ kind: "floor" }, { kind: "path", from: { x: 5, y: 90 }, to: { x: 95, y: 90 } }],
    highlight: ["near-shoulder", "near-ankle"],
    poses: [stride("near", 180, 22), stride("far", 180, 22)],
  },
  sources: ["world-health-organization-2020"],
};
