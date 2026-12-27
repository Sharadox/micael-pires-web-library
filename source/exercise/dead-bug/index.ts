import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseGround } from "@sharadox/micael-pires-web-library/pose-ground";

/**
 * The dead bug: lying on the back, reaching an arm and the opposite leg away while the lower back stays down.
 *
 * @example
 * DEAD_BUG.title.en; // "Dead Bug"
 */
export const DEAD_BUG: TrainingExercise = {
  identifier: "dead-bug",
  title: { en: "Dead Bug", pt: "Inseto Morto" },
  description: {
    en: "Lying on your back with arms and legs up, you slowly reach one arm and the opposite leg toward the floor while your lower back stays pressed down. It teaches the deep stomach muscles to hold the spine still while the limbs move, a base for running and lifting.",
    pt: "Deitado de costas com os braços e as pernas no ar, levas devagar um braço e a perna oposta em direção ao chão enquanto a zona lombar fica colada ao chão. Ensina os músculos profundos da barriga a manter a coluna parada enquanto os membros se mexem, uma base para correr e levantar pesos.",
  },
  category: "core",
  qualities: ["strength", "endurance", "balance"],
  muscles: { primary: ["abdominals"], secondary: ["obliques", "hip-flexors"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: true,
  steps: [
    {
      en: "Lie on your back, arms pointing straight up to the ceiling, hips and knees bent at 90 degrees, shins level with the floor.",
      pt: "Deita-te de costas, com os braços esticados para o teto e a anca e os joelhos dobrados a 90 graus, com as canelas paralelas ao chão.",
    },
    {
      en: "Breathe out and gently press your lower back into the floor; keep it there the whole time.",
      pt: "Expira e encosta suavemente a zona lombar ao chão; mantém-na assim o tempo todo.",
    },
    {
      en: "Slowly reach one arm back overhead and straighten the opposite leg toward the floor, stopping before your back lifts.",
      pt: "Leva devagar um braço para trás da cabeça e estica a perna oposta em direção ao chão, parando antes de as costas levantarem.",
    },
    {
      en: "Bring them back to the start and repeat with the other arm and leg.",
      pt: "Volta à posição inicial e repete com o outro braço e a outra perna.",
    },
  ],
  mistakes: [
    {
      en: "The lower back arching off the floor: shorten the reach, keeping the leg higher.",
      pt: "Zona lombar a arquear e a sair do chão: encurta o movimento, com a perna mais alta.",
    },
    {
      en: "Moving fast and swinging: take three to four seconds to reach and return.",
      pt: "Mexer depressa e balançar: demora três a quatro segundos a esticar e a voltar.",
    },
    { en: "Holding the breath: breathe out as you reach.", pt: "Suster a respiração: expira enquanto esticas." },
  ],
  breathing: {
    en: "Breathe out slowly as you reach away, breathe in as you return.",
    pt: "Expira devagar ao esticar e inspira ao voltar.",
  },
  easier: [
    {
      text: {
        en: "Move only the legs, one at a time, tapping the heel to the floor with the knee bent.",
        pt: "Mexe só as pernas, uma de cada vez, a tocar com o calcanhar no chão e o joelho dobrado.",
      },
    },
  ],
  harder: [
    { exercise: "hollow-hold" },
    {
      text: {
        en: "Hold the reach for three seconds at the bottom of every repetition.",
        pt: "Mantém a posição esticada três segundos no fim de cada repetição.",
      },
    },
  ],
  kneeNote: {
    en: "Lying down takes the load off the knees completely; keep the knee bend at a comfortable angle. Mild discomfort up to 3 out of 10 that settles by the next morning is fine; sharp pain, or pain that grows, means stop.",
    pt: "Deitado, os joelhos ficam sem carga nenhuma; mantém a dobra do joelho num ângulo confortável. Um desconforto ligeiro até 3 em 10, que passa até à manhã seguinte, é aceitável; dor aguda, ou dor que aumenta, significa parar.",
  },
  figure: {
    facing: "right",
    duration: 6,
    props: [{ kind: "floor" }],
    highlight: ["hip"],
    poses: [
      poseGround(
        {
          hip: { x: 60, y: 0 },
          torso: -90,
          head: -90,
          arm: { near: { upper: 180, lower: 180 }, far: { upper: 180, lower: 180 } },
          leg: { near: { upper: 180, lower: 90, foot: 180 }, far: { upper: 180, lower: 90, foot: 180 } },
        },
        "right",
      ),
      poseGround(
        {
          hip: { x: 60, y: 0 },
          torso: -90,
          head: -90,
          arm: { near: { upper: -100, lower: -100 }, far: { upper: 180, lower: 180 } },
          leg: { near: { upper: 180, lower: 90, foot: 180 }, far: { upper: 100, lower: 100, foot: 170 } },
        },
        "right",
      ),
      poseGround(
        {
          hip: { x: 60, y: 0 },
          torso: -90,
          head: -90,
          arm: { near: { upper: 180, lower: 180 }, far: { upper: 180, lower: 180 } },
          leg: { near: { upper: 180, lower: 90, foot: 180 }, far: { upper: 180, lower: 90, foot: 180 } },
        },
        "right",
      ),
      poseGround(
        {
          hip: { x: 60, y: 0 },
          torso: -90,
          head: -90,
          arm: { near: { upper: 180, lower: 180 }, far: { upper: -100, lower: -100 } },
          leg: { near: { upper: 100, lower: 100, foot: 170 }, far: { upper: 180, lower: 90, foot: 180 } },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2011"],
};
