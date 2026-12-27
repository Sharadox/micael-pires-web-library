import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseGround } from "@sharadox/micael-pires-web-library/pose-ground";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const READY = { near: { upper: 25, lower: 110 }, far: { upper: 25, lower: 110 } };

const shuffle = (hipX: number, nearX: number, farX: number) =>
  poseGround(
    poseReach(
      {
        hip: { x: hipX, y: 60 },
        torso: 172,
        head: 178,
        arm: READY,
        leg: {
          near: { to: { x: nearX, y: 87 }, bend: "counterclockwise", foot: 60 },
          far: { to: { x: farX, y: 87 }, bend: "counterclockwise", foot: 60 },
        },
      },
      "right",
    ),
    "right",
  );

/**
 * The lateral shuffle: quick side steps in a low athletic stance, feet never touching, the first change of
 * direction a boxer or any sport needs.
 *
 * @example
 * LATERAL_SHUFFLE.measure; // "seconds"
 */
export const LATERAL_SHUFFLE: TrainingExercise = {
  identifier: "lateral-shuffle",
  title: { en: "Lateral Shuffle", pt: "Deslocamento Lateral" },
  description: {
    en: "In a low athletic stance, step sideways a few steps one way and then the other, the trailing foot following without the feet ever touching. It trains the side hip muscles, balance and changes of direction, which straight-line running never does, and it raises the heart rate without jumping.",
    pt: "Numa posição atlética baixa, dá alguns passos para o lado numa direção e depois na outra, com o pé de trás a seguir sem os pés nunca se tocarem. Treina os músculos laterais da anca, o equilíbrio e as mudanças de direção, que a corrida em linha reta nunca treina, e sobe o ritmo cardíaco sem saltos.",
  },
  category: "agility",
  qualities: ["agility", "balance", "cardio", "endurance"],
  muscles: { primary: ["abductors", "glutes", "quadriceps"], secondary: ["adductors", "calves", "heart-and-lungs"] },
  equipment: ["floor"],
  measure: "seconds",
  perSide: false,
  steps: [
    {
      en: "Clear a strip of floor about three meters long. Stand with your feet a little wider than your hips, knees bent, hips back, chest up, hands in front.",
      pt: "Liberta uma faixa de chão com cerca de três metros. Fica com os pés um pouco mais afastados do que a anca, os joelhos dobrados, a anca para trás, o peito para cima e as mãos à frente.",
    },
    {
      en: "Step sideways with the leading foot, then bring the other foot after it, staying low; the feet never touch or cross.",
      pt: "Dá um passo para o lado com o pé da frente do movimento e traz o outro pé atrás dele, sempre baixo; os pés nunca se tocam nem se cruzam.",
    },
    {
      en: "After three or four steps, stop with control and shuffle back the other way.",
      pt: "Depois de três ou quatro passos, para com controlo e volta para o outro lado.",
    },
    {
      en: "Keep the steps quick and short and the head at the same height throughout.",
      pt: "Mantém os passos rápidos e curtos e a cabeça sempre à mesma altura.",
    },
  ],
  mistakes: [
    {
      en: "Knees caving in as you push off: push the knees out over the second toe.",
      pt: "Joelhos a cair para dentro ao empurrar: leva os joelhos para fora, por cima do segundo dedo.",
    },
    {
      en: "Bobbing up and down: stay at the same height, as if under a low ceiling.",
      pt: "Subir e descer: mantém a mesma altura, como se estivesses debaixo de um teto baixo.",
    },
    {
      en: "Clicking the feet together: keep a gap between them at every step.",
      pt: "Juntar os pés: deixa sempre espaço entre eles em cada passo.",
    },
  ],
  breathing: {
    en: "Breathe steadily through the whole effort.",
    pt: "Respira de forma regular durante todo o esforço.",
  },
  easier: [
    { exercise: "boxer-shuffle" },
    {
      text: {
        en: "Step sideways slowly, standing taller, pausing after each step.",
        pt: "Dá passos laterais devagar, mais direito, parando depois de cada passo.",
      },
    },
  ],
  harder: [
    {
      text: {
        en: "Stay lower, move faster, and touch the floor with one hand at each end.",
        pt: "Fica mais baixo, mexe-te mais depressa e toca no chão com uma mão em cada ponta.",
      },
    },
    { exercise: "rope-free-skipping" },
  ],
  kneeNote: {
    en: "Bend only as low as is comfortable, keep each knee over its second toe and never let it cave in; stop changes of direction with control, not with a jolt. Mild discomfort up to 3 out of 10 that settles by the next morning is fine; sharp pain or pain that grows means stop.",
    pt: "Baixa só até onde for confortável, mantém cada joelho por cima do segundo dedo e nunca o deixes cair para dentro; para as mudanças de direção com controlo, sem travões bruscos. Um desconforto ligeiro até 3 em 10, que passa até à manhã seguinte, não faz mal; dor aguda ou que aumenta é sinal para parar.",
  },
  figure: {
    facing: "right",
    duration: 2,
    props: [{ kind: "floor" }],
    highlight: ["hip", "near-knee"],
    poses: [shuffle(44, 56, 32), shuffle(50, 56, 44), shuffle(56, 68, 44)],
  },
  sources: ["american-college-of-sports-medicine-2011", "lauersen-2014"],
};
