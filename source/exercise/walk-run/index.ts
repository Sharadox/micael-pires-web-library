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
 * Walk–run: short stretches of easy running between walking breaks, the safest way back into running.
 *
 * @example
 * WALK_RUN.measure; // "minutes"
 */
export const WALK_RUN: TrainingExercise = {
  identifier: "walk-run",
  title: { en: "Walk–Run", pt: "Andar e Correr" },
  description: {
    en: "Easy running in short stretches, each followed by a walking break, repeated in rounds. It brings the heart, lungs, tendons and knees back to running gradually, because tendons adapt more slowly than the heart and lungs.",
    pt: "Corrida fácil em troços curtos, cada um seguido de uma pausa a caminhar, repetidos em rondas. Devolve o coração, os pulmões, os tendões e os joelhos à corrida aos poucos, porque os tendões se adaptam mais devagar do que o coração e os pulmões.",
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
      en: "Walk briskly for five minutes to warm up, on a soft, flat surface: a park path, a dirt track or grass.",
      pt: "Caminha depressa durante cinco minutos para aquecer, num piso macio e plano: um caminho de parque, de terra ou relva.",
    },
    {
      en: "Run gently for the round's running time: short, quick, quiet steps landing under your body, at a pace where you can talk.",
      pt: "Corre com calma durante o tempo de corrida da ronda: passos curtos, rápidos e silenciosos que pousam por baixo do corpo, a um ritmo em que consegues falar.",
    },
    {
      en: "Walk briskly for the round's walking time, letting your breathing settle before the next run.",
      pt: "Caminha depressa durante o tempo de caminhada da ronda, deixando a respiração acalmar antes da próxima corrida.",
    },
    {
      en: "Repeat the rounds the plan sets, keep the effort at 3 to 4 out of 10, and finish with a few minutes of walking.",
      pt: "Repete as rondas que o plano indica, mantém o esforço em 3 a 4 em 10 e termina com alguns minutos a caminhar.",
    },
  ],
  mistakes: [
    {
      en: "Running the running parts too fast because they are short: run slowly enough to talk the whole time.",
      pt: "Correr depressa demais os troços de corrida por serem curtos: corre devagar o suficiente para conseguir falar o tempo todo.",
    },
    {
      en: "Skipping the walking breaks on a good day: they protect the tendons; add running only as the plan does, never more than 10% a week.",
      pt: "Saltar as pausas a caminhar num dia bom: elas protegem os tendões; aumenta a corrida só como o plano indica, nunca mais de 10% por semana.",
    },
    {
      en: "Long strides landing on the heel far in front: shorten the step and quicken the rhythm (about 165–180 steps a minute).",
      pt: "Passadas compridas a cair no calcanhar muito à frente: encurta o passo e aumenta o ritmo (cerca de 165 a 180 passos por minuto).",
    },
  ],
  breathing: {
    en: "Breathe easily through nose and mouth; if you can't speak a full sentence, slow down or walk.",
    pt: "Respira com calma pelo nariz e pela boca; se não conseguires dizer uma frase completa, abranda ou caminha.",
  },
  easier: [
    { exercise: "brisk-walk" },
    {
      text: {
        en: "Shorter running parts (30 seconds) with longer walks (2 minutes).",
        pt: "Troços de corrida mais curtos (30 segundos) com caminhadas mais longas (2 minutos).",
      },
    },
  ],
  harder: [{ exercise: "easy-run" }],
  kneeNote: {
    en: "Run on soft, flat ground, avoid downhill running in the first months, and keep the steps short and quick so the knee lands bent under the body. Mild discomfort up to 3 out of 10 that is gone by the next morning is fine; sharp or growing knee pain, or pain along the shin or the foot, means walk home and skip the next run.",
    pt: "Corre em pisos macios e planos, evita correr a descer nos primeiros meses e mantém os passos curtos e rápidos para o joelho pousar dobrado por baixo do corpo. Um ligeiro desconforto até 3 em 10 que passe até à manhã seguinte é aceitável; dor aguda ou a aumentar no joelho, ou ao longo da canela ou do pé, significa voltar a casa a andar e saltar a próxima corrida.",
  },
  figure: {
    facing: "right",
    duration: 1.2,
    props: [{ kind: "floor" }, { kind: "path", from: { x: 5, y: 90 }, to: { x: 95, y: 90 } }],
    highlight: ["near-shoulder", "near-knee"],
    poses: [stride("near", 174, 25), stride("far", 174, 25)],
  },
  sources: ["nielsen-2014", "buist-2008", "world-health-organization-2020"],
};
