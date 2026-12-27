import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const FEET = {
  near: { to: { x: 52, y: 90 }, bend: "counterclockwise", foot: 90 },
  far: { to: { x: 52, y: 90 }, bend: "counterclockwise", foot: 90 },
} as const;

/**
 * The bodyweight squat: hips back and down, then up, with nothing behind you. Depth goes only as far as it stays
 * pain-free.
 *
 * @example
 * BODYWEIGHT_SQUAT.title.pt; // "Agachamento"
 */
export const BODYWEIGHT_SQUAT: TrainingExercise = {
  identifier: "bodyweight-squat",
  title: { en: "Bodyweight Squat", pt: "Agachamento" },
  description: {
    en: "The free squat: sit your hips back and down as deep as stays comfortable, then stand. It builds the leg strength and endurance behind walking, climbing, lifting and a boxer's stance, and keeps hips, knees and ankles moving through their range.",
    pt: "O agachamento livre: leva a anca para trás e para baixo até onde for confortável e depois levanta-te. Dá às pernas a força e a resistência de que precisas para andar, subir, pegar em coisas e manter a guarda de um pugilista, e mantém a anca, os joelhos e os tornozelos a mexer em toda a amplitude.",
  },
  category: "legs",
  qualities: ["strength", "endurance", "mobility", "muscle-growth"],
  muscles: { primary: ["quadriceps", "glutes"], secondary: ["adductors", "hamstrings", "calves", "abdominals"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Stand with your feet shoulder-width apart, toes turned out slightly, weight spread over the whole foot.",
      pt: "Fica de pé com os pés à largura dos ombros, as pontas ligeiramente para fora e o peso distribuído pelo pé todo.",
    },
    {
      en: "Brace your stomach, reach your arms forward and push your hips back as your knees bend.",
      pt: "Firma a barriga, estica os braços para a frente e leva a anca para trás enquanto os joelhos dobram.",
    },
    {
      en: "Lower for about three seconds, only as deep as you stay pain-free with heels down and back long.",
      pt: "Desce durante cerca de três segundos, só até onde não houver dor, com os calcanhares no chão e as costas direitas.",
    },
    {
      en: "Drive up through the whole foot, knees pushing out over the toes, and finish standing tall.",
      pt: "Sobe a empurrar com o pé todo, com os joelhos a apontar para fora sobre os dedos, e acaba bem direito.",
    },
  ],
  mistakes: [
    {
      en: "Knees caving in, especially on the way up: think of spreading the floor apart with your feet.",
      pt: "Joelhos a cair para dentro, sobretudo a subir: pensa em afastar o chão com os pés.",
    },
    {
      en: "Heels lifting and weight rolling onto the toes: sit back more and keep the middle of the foot loaded.",
      pt: "Calcanhares a levantar e o peso a ir para as pontas: senta-te mais para trás e mantém o peso no meio do pé.",
    },
    {
      en: "Chasing depth through pain: stop a little above where it hurts; depth comes with weeks, not in one session.",
      pt: "Procurar profundidade com dor: para um pouco acima de onde dói; a profundidade vem com as semanas, não numa sessão.",
    },
  ],
  breathing: {
    en: "Breathe in on the way down, breathe out as you stand.",
    pt: "Inspira ao descer e expira ao levantar.",
  },
  easier: [{ exercise: "box-squat" }],
  harder: [
    {
      text: {
        en: "Tempo squat: three seconds down, a two-second pause at the bottom, then stand.",
        pt: "Agachamento com tempo: três segundos a descer, uma pausa de dois segundos em baixo e depois subir.",
      },
    },
    { exercise: "split-squat" },
  ],
  kneeNote: {
    en: "Knees may travel forward past the toes if that is comfortable; what matters is that they track over the second toe and never cave in. Control the depth and stay above any pinch. Mild discomfort up to 3 out of 10 that settles by the next morning is acceptable; sharp or growing pain means stop and go back to the chair.",
    pt: "Os joelhos podem passar à frente dos dedos se for confortável; o que importa é que sigam a linha do segundo dedo e nunca caiam para dentro. Controla a profundidade e fica acima de qualquer picada. Um desconforto ligeiro até 3 em 10 que passa até à manhã seguinte é aceitável; dor aguda ou a aumentar significa parar e voltar à cadeira.",
  },
  figure: {
    facing: "right",
    duration: 4,
    props: [{ kind: "floor" }],
    highlight: ["near-knee", "hip"],
    poses: [
      poseReach(
        {
          hip: { x: 52, y: 54 },
          torso: 180,
          head: 180,
          arm: { near: { upper: 5, lower: 5 }, far: { upper: 5, lower: 5 } },
          leg: FEET,
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 40, y: 70 },
          torso: 140,
          head: 165,
          arm: { near: { upper: 95, lower: 95 }, far: { upper: 95, lower: 95 } },
          leg: FEET,
        },
        "right",
      ),
    ],
  },
  sources: ["lauersen-2014", "schoenfeld-2017"],
};
