import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseGround } from "@sharadox/micael-pires-web-library/pose-ground";

/**
 * The prone Y-T-W raise: lying face down and lifting the arms in the shapes of a Y, a T and a W, for the small
 * muscles that hold the shoulder blades.
 *
 * @example
 * PRONE_Y_T_W_RAISE.title.en; // "Prone Y-T-W Raise"
 */
export const PRONE_Y_T_W_RAISE: TrainingExercise = {
  identifier: "prone-y-t-w-raise",
  title: { en: "Prone Y-T-W Raise", pt: "Elevações em Y, T e W Deitado" },
  description: {
    en: "Lying face down, lift your arms a little off the floor in three shapes: a Y overhead, a T out to the sides and a W with the elbows pulled down. It strengthens the muscles between and below the shoulder blades, which keep shoulders healthy for pushing, punching and long days at a desk. Without weights the load is light, so slow lifts and two-second holds make it count.",
    pt: "Deitado de barriga para baixo, levanta um pouco os braços do chão em três formas: um Y acima da cabeça, um T para os lados e um W com os cotovelos puxados para baixo. Fortalece os músculos entre e por baixo das omoplatas, que mantêm os ombros saudáveis para empurrar, dar socos e passar dias longos à secretária. Sem pesos a carga é leve, por isso subidas lentas e paragens de dois segundos fazem a diferença.",
  },
  category: "pull",
  qualities: ["endurance", "strength"],
  muscles: { primary: ["upper-back", "rear-shoulder"], secondary: ["lower-back", "side-shoulder"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Lie face down on a mat, legs straight, forehead resting on a folded towel, thumbs pointing up throughout.",
      pt: "Deita-te de barriga para baixo num tapete, com as pernas esticadas, a testa apoiada numa toalha dobrada e os polegares sempre virados para cima.",
    },
    {
      en: "Y: arms overhead in a wide Y; pull the shoulder blades down and lift the arms a few centimeters; hold two seconds and lower.",
      pt: "Y: braços acima da cabeça, num Y aberto; leva as omoplatas para baixo e levanta os braços uns centímetros; mantém dois segundos e baixa.",
    },
    {
      en: "T: arms straight out to the sides; squeeze the shoulder blades together and lift; hold two seconds and lower.",
      pt: "T: braços esticados para os lados; junta as omoplatas e levanta; mantém dois segundos e baixa.",
    },
    {
      en: "W: elbows bent and pulled down toward your ribs, hands beside your head; lift the elbows and hands; hold two seconds and lower. One Y, one T and one W make one repetition.",
      pt: "W: cotovelos dobrados e puxados para baixo, em direção às costelas, com as mãos ao lado da cabeça; levanta os cotovelos e as mãos; mantém dois segundos e baixa. Um Y, um T e um W fazem uma repetição.",
    },
  ],
  mistakes: [
    {
      en: "Lifting the chest high and arching the lower back: keep the chest down; only the arms rise.",
      pt: "Levantar muito o peito e arquear a zona lombar: mantém o peito em baixo; só os braços sobem.",
    },
    {
      en: "Shrugging toward the ears: start every lift by pulling the shoulder blades down.",
      pt: "Encolher os ombros para as orelhas: começa cada subida por levar as omoplatas para baixo.",
    },
    {
      en: "Swinging the arms up fast: lift slowly and hold; the hold is the exercise.",
      pt: "Atirar os braços para cima depressa: levanta devagar e mantém; a paragem é o exercício.",
    },
  ],
  breathing: {
    en: "Breathe out as you lift, breathe in as you lower.",
    pt: "Expira ao levantar e inspira ao baixar.",
  },
  easier: [
    { exercise: "superman" },
    {
      text: {
        en: "Do only the T and the W, with shorter holds.",
        pt: "Faz só o T e o W, com paragens mais curtas.",
      },
    },
  ],
  harder: [
    { exercise: "reverse-snow-angel" },
    {
      text: {
        en: "Hold each shape five seconds, or do them lying chest-down on a bench or the edge of a bed with the arms hanging.",
        pt: "Mantém cada forma cinco segundos, ou faz deitado de peito numa ponta da cama, com os braços pendurados.",
      },
    },
  ],
  kneeNote: {
    en: "Lying face down presses the kneecaps on the floor: use a mat or a folded towel under them. Mild discomfort up to 3 out of 10 that settles by the next morning is fine; sharp pain or pain that grows means stop.",
    pt: "Deitado de barriga para baixo, as rótulas ficam apoiadas no chão: usa um tapete ou uma toalha dobrada por baixo. Um desconforto ligeiro até 3 em 10, que passa até à manhã seguinte, não faz mal; dor aguda ou que aumenta é sinal para parar.",
  },
  figure: {
    facing: "right",
    duration: 4,
    props: [{ kind: "floor" }],
    highlight: ["near-shoulder"],
    poses: [
      poseGround(
        {
          hip: { x: 42, y: 80 },
          torso: 90,
          head: 92,
          arm: { near: { upper: 92, lower: 92 }, far: { upper: 92, lower: 92 } },
          leg: { near: { upper: -90, lower: -90, foot: -60 }, far: { upper: -90, lower: -90, foot: -60 } },
        },
        "right",
      ),
      poseGround(
        {
          hip: { x: 42, y: 80 },
          torso: 91,
          head: 92,
          arm: { near: { upper: 104, lower: 104 }, far: { upper: 104, lower: 104 } },
          leg: { near: { upper: -90, lower: -90, foot: -60 }, far: { upper: -90, lower: -90, foot: -60 } },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2009"],
};
