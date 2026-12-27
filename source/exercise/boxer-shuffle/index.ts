import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseGround } from "@sharadox/micael-pires-web-library/pose-ground";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const GUARD = { near: { upper: 25, lower: 160 }, far: { upper: 12, lower: 168 } };

const step = (hipX: number, frontX: number, backX: number) =>
  poseGround(
    poseReach(
      {
        hip: { x: hipX, y: 57 },
        torso: 178,
        head: 180,
        arm: GUARD,
        leg: {
          near: { to: { x: frontX, y: 89 }, bend: "counterclockwise", foot: 90 },
          far: { to: { x: backX, y: 86 }, bend: "counterclockwise", foot: 60 },
        },
      },
      "right",
    ),
    "right",
  );

/**
 * The boxer's step: moving forward and back in a boxing stance with small gliding steps, never crossing the feet and
 * never jumping.
 *
 * @example
 * BOXER_SHUFFLE.measure; // "seconds"
 */
export const BOXER_SHUFFLE: TrainingExercise = {
  identifier: "boxer-shuffle",
  title: { en: "Boxer's Step", pt: "Passo de Boxe" },
  description: {
    en: "In a boxing stance, move forward with a small step of the front foot and let the back foot follow the same distance; move back the opposite way. The feet never cross and never leave the floor for more than a moment, so it trains balance, coordination and quick feet without impact on the knees.",
    pt: "Na posição de boxe, avança com um passo pequeno do pé da frente e deixa o pé de trás seguir a mesma distância; recua da forma inversa. Os pés nunca se cruzam nem saem do chão mais do que um instante, por isso treina o equilíbrio, a coordenação e a rapidez dos pés sem impacto nos joelhos.",
  },
  category: "agility",
  qualities: ["agility", "balance", "cardio"],
  muscles: { primary: ["calves", "glutes", "heart-and-lungs"], secondary: ["quadriceps", "adductors", "foot"] },
  equipment: ["floor"],
  measure: "seconds",
  perSide: false,
  steps: [
    {
      en: "Take your boxing stance: feet a little wider than your hips, one foot a step ahead, back heel slightly up, knees soft, guard up.",
      pt: "Põe-te na posição de boxe: pés um pouco mais afastados do que a anca, um pé um passo à frente, o calcanhar de trás um pouco levantado, os joelhos soltos e a guarda em cima.",
    },
    {
      en: "Forward: push off the back foot and slide the front foot a short step ahead, then bring the back foot the same distance.",
      pt: "Para a frente: empurra com o pé de trás e desliza o pé da frente um passo curto, e depois traz o pé de trás a mesma distância.",
    },
    {
      en: "Back: push off the front foot and move the back foot first, then the front foot follows.",
      pt: "Para trás: empurra com o pé da frente e mexe primeiro o pé de trás; depois o da frente acompanha.",
    },
    {
      en: "Keep the same distance between the feet after every step, staying light and quiet on the balls of the feet.",
      pt: "Mantém a mesma distância entre os pés depois de cada passo, leve e silencioso, na parte da frente dos pés.",
    },
  ],
  mistakes: [
    {
      en: "Crossing or bringing the feet together: the stance stays the same width after every step.",
      pt: "Cruzar ou juntar os pés: a posição fica com a mesma largura depois de cada passo.",
    },
    {
      en: "Hopping instead of stepping: glide; one foot is always on the floor.",
      pt: "Saltitar em vez de dar passos: desliza; há sempre um pé no chão.",
    },
    {
      en: "Big, slow steps: short, quick steps keep you balanced.",
      pt: "Passos grandes e lentos: passos curtos e rápidos mantêm-te equilibrado.",
    },
  ],
  breathing: {
    en: "Breathe steadily; you should still be able to say a few words.",
    pt: "Respira de forma regular; deves conseguir dizer algumas palavras.",
  },
  easier: [
    { exercise: "marching" },
    {
      text: {
        en: "Step slowly forward and back, pausing in stance after each step.",
        pt: "Avança e recua devagar, parando na posição depois de cada passo.",
      },
    },
  ],
  harder: [{ exercise: "lateral-shuffle" }, { exercise: "shadow-boxing" }],
  kneeNote: {
    en: "Soft knees over the toes, never locked and never twisting; short steps keep the load on the knees small. Mild discomfort up to 3 out of 10 that settles by the next morning is fine; sharp pain or pain that grows means stop.",
    pt: "Joelhos soltos e por cima dos pés, nunca trancados nem a torcer; passos curtos mantêm a carga nos joelhos pequena. Um desconforto ligeiro até 3 em 10, que passa até à manhã seguinte, não faz mal; dor aguda ou que aumenta é sinal para parar.",
  },
  figure: {
    facing: "right",
    duration: 2,
    props: [{ kind: "floor" }],
    highlight: ["near-ankle", "far-ankle"],
    poses: [step(44, 55, 33), step(47, 61, 33), step(50, 61, 39)],
  },
  sources: ["american-college-of-sports-medicine-2011", "lauersen-2014"],
};
