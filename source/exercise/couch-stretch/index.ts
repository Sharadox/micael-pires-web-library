import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

/**
 * Couch stretch: kneeling with the back shin up a wall, the strongest stretch for the front of the hip and thigh,
 * which long sitting shortens.
 *
 * @example
 * COUCH_STRETCH.perSide; // true
 */
export const COUCH_STRETCH: TrainingExercise = {
  identifier: "couch-stretch",
  title: { en: "Couch Stretch", pt: "Alongamento do Sofá" },
  description: {
    en: "A half-kneeling stretch with the back shin resting up a wall or the back of a sofa. It lengthens the hip flexors and the front of the thigh, which hours of sitting keep short and which pull on the knee.",
    pt: "Um alongamento meio ajoelhado com a canela de trás apoiada numa parede ou nas costas de um sofá. Alonga os flexores da anca e a frente da coxa, que horas sentado encurtam e que puxam pelo joelho.",
  },
  category: "mobility",
  qualities: ["flexibility", "mobility"],
  muscles: { primary: ["hip-flexors", "quadriceps"], secondary: ["glutes", "abdominals"] },
  equipment: ["floor", "wall", "towel"],
  measure: "seconds",
  perSide: true,
  steps: [
    {
      en: "Fold a towel or cushion thickly and put it against the wall: the back knee will rest on it.",
      pt: "Dobra bem uma toalha ou almofada e encosta-a à parede: o joelho de trás vai apoiar-se nela.",
    },
    {
      en: "Kneel facing away from the wall with one knee on the pad and that shin and foot up the wall; step the other foot forward, flat, knee over the ankle.",
      pt: "Ajoelha-te de costas para a parede com um joelho na almofada e essa canela e pé encostados à parede; leva o outro pé à frente, bem assente, com o joelho por cima do tornozelo.",
    },
    {
      en: "Squeeze the glute of the back leg and tuck the pelvis under, so the stretch moves to the front of the hip.",
      pt: "Contrai o glúteo da perna de trás e encaixa a bacia para baixo, para o alongamento passar para a frente da anca.",
    },
    {
      en: "Only when that is easy, lift your chest toward upright; hold 30 to 60 seconds, then change sides.",
      pt: "Só quando isso for fácil, levanta o peito até ficares direito; mantém 30 a 60 segundos e troca de lado.",
    },
  ],
  mistakes: [
    {
      en: "Arching the lower back to get upright: tuck the pelvis and stay leaning forward until the hip allows more.",
      pt: "Arquear a zona lombar para ficar direito: encaixa a bacia e fica inclinado para a frente até a anca deixar ir mais longe.",
    },
    {
      en: "Kneeling closer to the wall than the knee likes: start with the knee a hand or two away from the wall.",
      pt: "Ajoelhar mais perto da parede do que o joelho gosta: começa com o joelho a um ou dois palmos da parede.",
    },
    {
      en: "Letting the front knee fall inward: keep it over the second toe.",
      pt: "Deixar o joelho da frente cair para dentro: mantém-no alinhado com o segundo dedo do pé.",
    },
  ],
  breathing: {
    en: "Slow breaths; with each breath out, squeeze the back glute a little more.",
    pt: "Respirações lentas; a cada expiração, contrai um pouco mais o glúteo de trás.",
  },
  easier: [
    {
      text: {
        en: "Half-kneeling hip flexor stretch away from the wall, back foot on the floor, hands on the front knee.",
        pt: "Alongamento dos flexores da anca meio ajoelhado, longe da parede, com o pé de trás no chão e as mãos no joelho da frente.",
      },
    },
  ],
  harder: [
    {
      text: {
        en: "Torso fully upright with both arms reaching overhead, back glute squeezed.",
        pt: "Tronco totalmente direito com os dois braços esticados acima da cabeça e o glúteo de trás contraído.",
      },
    },
    { exercise: "worlds-greatest-stretch" },
  ],
  kneeNote: {
    en: "The back knee bends deeply and carries weight: pad it thickly, and move it away from the wall to bend it less. Pressure on the kneecap that rises above 3 out of 10 means more padding or the easier version.",
    pt: "O joelho de trás dobra muito e suporta peso: almofada-o bem e afasta-o da parede para dobrar menos. Pressão na rótula acima de 3 em 10 pede mais almofada ou a versão mais fácil.",
  },
  figure: {
    facing: "right",
    duration: 30,
    props: [{ kind: "floor" }, { kind: "wall", x: 12 }],
    highlight: ["hip", "far-knee"],
    poses: [
      poseReach(
        {
          hip: { x: 25, y: 74.4 },
          torso: 172,
          head: 180,
          arm: { near: { upper: 25, lower: 45 }, far: { upper: 25, lower: 45 } },
          leg: {
            near: { to: { x: 52, y: 90 }, bend: "counterclockwise", foot: 90 },
            far: { upper: -30, lower: 180, foot: 180 },
          },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2011"],
};
