import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

/**
 * The bear crawl hold: on hands and toes with the knees hovering just off the floor.
 *
 * @example
 * BEAR_CRAWL_HOLD.title.en; // "Bear Crawl Hold"
 */
export const BEAR_CRAWL_HOLD: TrainingExercise = {
  identifier: "bear-crawl-hold",
  title: { en: "Bear Crawl Hold", pt: "Posição de Urso" },
  description: {
    en: "On your hands and toes, with your knees hovering a few centimeters off the floor, you hold still. It trains the whole trunk, the shoulders and the thighs together, a base for crawling and for boxing's braced stance.",
    pt: "Apoiado nas mãos e nas pontas dos pés, com os joelhos a pairar a poucos centímetros do chão, ficas parado. Treina o tronco todo, os ombros e as coxas ao mesmo tempo, uma base para gatinhar e para a postura firme do boxe.",
  },
  category: "core",
  qualities: ["endurance", "strength", "balance"],
  muscles: {
    primary: ["abdominals", "front-shoulder", "quadriceps"],
    secondary: ["obliques", "triceps", "hip-flexors"],
  },
  equipment: ["floor"],
  measure: "seconds",
  perSide: false,
  steps: [
    {
      en: "Start on your hands and knees, hands under your shoulders, knees under your hips, toes tucked.",
      pt: "Começa apoiado nas mãos e nos joelhos, com as mãos por baixo dos ombros, os joelhos por baixo da anca e as pontas dos pés apoiadas.",
    },
    {
      en: "Brace your stomach and press the floor away with your hands.",
      pt: "Firma a barriga e empurra o chão com as mãos.",
    },
    {
      en: "Lift your knees two or three centimeters off the floor, keeping your back flat.",
      pt: "Levanta os joelhos dois ou três centímetros do chão, com as costas direitas.",
    },
    {
      en: "Hold for the prescribed seconds, then lower your knees gently.",
      pt: "Mantém durante os segundos indicados e depois pousa os joelhos com cuidado.",
    },
  ],
  mistakes: [
    {
      en: "Hips shooting up high: keep the back level, knees just off the floor.",
      pt: "Anca a subir muito: mantém as costas niveladas e os joelhos mesmo junto ao chão.",
    },
    {
      en: "Rounding the upper back or sinking between the shoulders: push the floor away.",
      pt: "Arredondar a parte de cima das costas ou afundar entre os ombros: empurra o chão.",
    },
    {
      en: "Holding the breath: breathe slowly through the hold.",
      pt: "Suster a respiração: respira devagar durante a posição.",
    },
  ],
  breathing: {
    en: "Breathe slowly and steadily; let the stomach stay braced but not locked.",
    pt: "Respira devagar e de forma regular; mantém a barriga firme, mas não bloqueada.",
  },
  easier: [
    { exercise: "bird-dog" },
    {
      text: { en: "Hover the knees for five seconds at a time.", pt: "Levanta os joelhos cinco segundos de cada vez." },
    },
  ],
  harder: [
    {
      text: {
        en: "Lift one hand or one foot at a time while holding, or crawl slowly forward and back.",
        pt: "Levanta uma mão ou um pé de cada vez enquanto manténs, ou gatinha devagar para a frente e para trás.",
      },
    },
  ],
  kneeNote: {
    en: "The knees bend at about 90 degrees and carry only bodyweight, which is usually gentle. If the front of the knee aches, hold for shorter times. Mild discomfort up to 3 out of 10 that settles by the next morning is fine; sharp pain means stop.",
    pt: "Os joelhos dobram a cerca de 90 graus e só levam o peso do corpo, o que costuma ser suave. Se a frente do joelho doer, faz posições mais curtas. Um desconforto ligeiro até 3 em 10, que passa até à manhã seguinte, é aceitável; dor aguda significa parar.",
  },
  figure: {
    facing: "right",
    duration: 1,
    props: [{ kind: "floor" }],
    highlight: ["hip", "near-knee"],
    poses: [
      poseReach(
        {
          hip: { x: 46, y: 66 },
          torso: 90,
          head: 98,
          arm: { near: { to: { x: 72, y: 90 }, bend: "clockwise" }, far: { to: { x: 72, y: 90 }, bend: "clockwise" } },
          leg: { near: { upper: 0, lower: -90, foot: 0 }, far: { upper: 0, lower: -90, foot: 0 } },
        },
        "right",
      ),
    ],
  },
  sources: ["lauersen-2014"],
};
