import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const FOOT = { to: { x: 50, y: 90 }, bend: "counterclockwise", foot: 90 } as const;
const HANDS_ON_HIPS = { upper: -25, lower: 55 };

/**
 * Hip circles: hands on the hips, drawing slow, wide circles with the pelvis to warm the hips and lower back.
 *
 * @example
 * HIP_CIRCLE.category; // "warm-up"
 */
export const HIP_CIRCLE: TrainingExercise = {
  identifier: "hip-circle",
  title: { en: "Hip Circle", pt: "Círculos de Anca" },
  description: {
    en: "With your hands on your hips, draw slow, wide circles with the pelvis, one way and then the other. It moves the hips and lower back through all their directions after hours in a chair and gets them ready for squats, lunges and running.",
    pt: "Com as mãos na anca, desenha círculos lentos e largos com a bacia, para um lado e depois para o outro. Mexe as ancas e a zona lombar em todas as direções depois de horas sentado e prepara-as para agachamentos, afundos e corrida.",
  },
  category: "warm-up",
  qualities: ["mobility"],
  muscles: { primary: ["hip-flexors", "lower-back"], secondary: ["obliques", "glutes", "adductors"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Stand with your feet a little wider than your hips, knees soft, hands on your hips.",
      pt: "Fica de pé com os pés um pouco mais afastados do que a anca, os joelhos soltos e as mãos na anca.",
    },
    {
      en: "Push your hips forward, then around to one side, back, and to the other side, drawing a circle.",
      pt: "Empurra a anca para a frente, depois para um lado, para trás e para o outro lado, desenhando um círculo.",
    },
    {
      en: "Keep your head and shoulders over your feet while the hips do the moving; make the circle a little bigger each time.",
      pt: "Mantém a cabeça e os ombros por cima dos pés enquanto a anca se mexe; faz o círculo um pouco maior de cada vez.",
    },
    {
      en: "After the circles one way, do the same number the other way.",
      pt: "Depois dos círculos para um lado, faz o mesmo número para o outro.",
    },
  ],
  mistakes: [
    {
      en: "Moving the whole upper body instead of the hips: keep the shoulders quiet, as if carrying a tray.",
      pt: "Mexer o tronco todo em vez da anca: mantém os ombros quietos, como se levasses um tabuleiro.",
    },
    {
      en: "Rushing small circles: go slowly and use the whole range that feels easy.",
      pt: "Fazer círculos pequenos e rápidos: vai devagar e usa toda a amplitude que for confortável.",
    },
    {
      en: "Locking the knees: keep them soft throughout.",
      pt: "Trancar os joelhos: mantém-nos soltos durante todo o movimento.",
    },
  ],
  breathing: {
    en: "Breathe slowly and evenly, one breath for each circle.",
    pt: "Respira devagar e de forma regular, uma respiração por cada círculo.",
  },
  easier: [
    {
      text: {
        en: "Smaller circles, or rock only forward and back.",
        pt: "Círculos mais pequenos, ou balança só para a frente e para trás.",
      },
    },
  ],
  harder: [{ exercise: "hip-switch" }, { exercise: "worlds-greatest-stretch" }],
  kneeNote: {
    en: "Soft knees, pointing the same way as the toes; let the hips move, not the knees. Mild discomfort up to 3 out of 10 that settles by the next morning is fine; sharp pain or pain that grows means stop.",
    pt: "Joelhos soltos, virados para o mesmo lado que os pés; deixa mexer a anca, não os joelhos. Um desconforto ligeiro até 3 em 10, que passa até à manhã seguinte, não faz mal; dor aguda ou que aumenta é sinal para parar.",
  },
  figure: {
    facing: "right",
    duration: 4,
    props: [{ kind: "floor" }],
    highlight: ["hip"],
    poses: [
      poseReach(
        {
          hip: { x: 53, y: 54.5 },
          torso: 188,
          head: 184,
          arm: { near: HANDS_ON_HIPS, far: HANDS_ON_HIPS },
          leg: { near: FOOT, far: FOOT },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 50, y: 54.5 },
          torso: 180,
          head: 180,
          arm: { near: HANDS_ON_HIPS, far: HANDS_ON_HIPS },
          leg: { near: FOOT, far: FOOT },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 46.5, y: 55 },
          torso: 170,
          head: 175,
          arm: { near: HANDS_ON_HIPS, far: HANDS_ON_HIPS },
          leg: { near: FOOT, far: FOOT },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 50, y: 54.5 },
          torso: 180,
          head: 180,
          arm: { near: HANDS_ON_HIPS, far: HANDS_ON_HIPS },
          leg: { near: FOOT, far: FOOT },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2011"],
};
