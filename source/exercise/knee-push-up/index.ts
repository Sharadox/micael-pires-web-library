import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

/**
 * The knee push-up: a push-up from the knees, a shorter lever than the full push-up.
 *
 * @example
 * KNEE_PUSH_UP.title.en; // "Knee Push-Up"
 */
export const KNEE_PUSH_UP: TrainingExercise = {
  identifier: "knee-push-up",
  title: { en: "Knee Push-Up", pt: "Flexão de Joelhos" },
  description: {
    en: "A push-up with your knees on the floor instead of your toes. The shorter lever lowers the load, so you can train the floor push-up's full depth before you can do it on your toes.",
    pt: "Uma flexão com os joelhos no chão em vez das pontas dos pés. A alavanca mais curta reduz a carga, e assim treinas a profundidade toda da flexão no chão antes de a conseguires fazer nas pontas dos pés.",
  },
  category: "push",
  qualities: ["strength", "endurance", "muscle-growth"],
  muscles: { primary: ["chest", "triceps", "front-shoulder"], secondary: ["abdominals", "glutes"] },
  equipment: ["floor", "towel"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Kneel on a folded towel and put your hands on the floor a little wider than your shoulders.",
      pt: "Ajoelha-te numa toalha dobrada e põe as mãos no chão um pouco mais afastadas do que os ombros.",
    },
    {
      en: "Walk your hands forward until your body is a straight line from head to knees; squeeze your glutes.",
      pt: "Avança as mãos até o corpo formar uma linha reta da cabeça aos joelhos; contrai os glúteos.",
    },
    {
      en: "Lower your chest toward the floor over two to three seconds, elbows about 45 degrees from your body.",
      pt: "Desce o peito em direção ao chão durante dois a três segundos, com os cotovelos a uns 45 graus do corpo.",
    },
    {
      en: "Stop a fist's width above the floor, then push back up until your arms are straight.",
      pt: "Para a um punho do chão e depois empurra de volta até os braços ficarem esticados.",
    },
  ],
  mistakes: [
    {
      en: "Bending at the hips, with the bottom in the air: move the hands forward and keep hips in line with knees and shoulders.",
      pt: "Dobrar pela anca, com o rabo no ar: avança as mãos e mantém a anca alinhada com os joelhos e os ombros.",
    },
    {
      en: "Kneeling right on the kneecaps on a hard floor: use a folded towel and rest on the area just above the kneecap.",
      pt: "Ajoelhar mesmo em cima das rótulas num chão duro: usa uma toalha dobrada e apoia-te na zona logo acima da rótula.",
    },
    {
      en: "Elbows flared straight out: tuck them to about 45 degrees to spare the shoulders.",
      pt: "Cotovelos abertos para os lados: aproxima-os a uns 45 graus para poupar os ombros.",
    },
  ],
  breathing: {
    en: "Breathe in as you lower, breathe out as you push up.",
    pt: "Inspira ao descer e expira ao empurrar para cima.",
  },
  easier: [{ exercise: "incline-push-up" }, { exercise: "wall-push-up" }],
  harder: [{ exercise: "push-up" }],
  kneeNote: {
    en: "Kneeling puts weight on the kneecaps: kneel on a folded towel or a cushion, with the weight just above the kneecap rather than on it. Mild discomfort up to 3 out of 10 that settles by the next morning is fine; sharp pain, or pain that grows, means stop and switch to the incline push-up.",
    pt: "Estar de joelhos põe peso nas rótulas: ajoelha-te sobre uma toalha dobrada ou uma almofada, com o peso logo acima da rótula e não em cima dela. Um desconforto ligeiro até 3 em 10, que passa até à manhã seguinte, é aceitável; dor aguda, ou dor que aumenta, significa parar e passar para a flexão inclinada.",
  },
  figure: {
    facing: "right",
    duration: 3,
    props: [{ kind: "floor" }],
    highlight: ["near-shoulder", "near-elbow"],
    poses: [
      poseReach(
        {
          hip: { x: 51.9, y: 79.6 },
          torso: 117.7,
          head: 122,
          arm: { near: { to: { x: 70, y: 90 }, bend: "clockwise" }, far: { to: { x: 70, y: 90 }, bend: "clockwise" } },
          leg: {
            near: { to: { x: 18, y: 88 }, bend: "counterclockwise", foot: -90 },
            far: { to: { x: 18, y: 88 }, bend: "counterclockwise", foot: -90 },
          },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 53.8, y: 85.2 },
          torso: 99.1,
          head: 104,
          arm: { near: { to: { x: 70, y: 90 }, bend: "clockwise" }, far: { to: { x: 70, y: 90 }, bend: "clockwise" } },
          leg: {
            near: { to: { x: 18, y: 88 }, bend: "counterclockwise", foot: -90 },
            far: { to: { x: 18, y: 88 }, bend: "counterclockwise", foot: -90 },
          },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2009"],
};
