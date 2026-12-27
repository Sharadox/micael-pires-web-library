import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const FEET = {
  near: { to: { x: 46, y: 90 }, bend: "counterclockwise", foot: 90 },
  far: { to: { x: 46, y: 90 }, bend: "counterclockwise", foot: 90 },
} as const;

/**
 * The box squat: sitting back to touch a chair and standing up again. The squat with a built-in depth limit, the
 * first squat for knees that hurt easily.
 *
 * @example
 * BOX_SQUAT.equipment; // ["chair"]
 */
export const BOX_SQUAT: TrainingExercise = {
  identifier: "box-squat",
  title: { en: "Box Squat to a Chair", pt: "Agachamento até à Cadeira" },
  description: {
    en: "You sit back until your glutes lightly touch a chair, then stand up without rocking. The chair sets a safe, repeatable depth and teaches you to squat with the hips rather than pushing the knees forward: the movement behind every time you sit, stand and lift.",
    pt: "Sentas-te para trás até os glúteos tocarem levemente numa cadeira e voltas a levantar-te sem balanço. A cadeira marca uma profundidade segura e sempre igual e ensina-te a agachar com a anca em vez de empurrar os joelhos para a frente: o movimento por trás de cada vez que te sentas, te levantas e pegas em algo.",
  },
  category: "legs",
  qualities: ["strength", "endurance", "mobility"],
  muscles: { primary: ["quadriceps", "glutes"], secondary: ["hamstrings", "adductors", "abdominals"] },
  equipment: ["chair"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Stand in front of a sturdy chair (against a wall so it can't slide), feet shoulder-width apart, toes turned out a little.",
      pt: "Fica de pé em frente a uma cadeira firme (encostada à parede para não escorregar), com os pés à largura dos ombros e as pontas um pouco para fora.",
    },
    {
      en: "Reach your arms forward, push your hips back and bend your knees, lowering for about three seconds.",
      pt: "Estica os braços para a frente, leva a anca para trás e dobra os joelhos, a descer durante cerca de três segundos.",
    },
    {
      en: "Touch the seat lightly with your glutes without sitting down or relaxing.",
      pt: "Toca levemente no assento com os glúteos, sem te sentares nem relaxares.",
    },
    {
      en: "Push the floor away through your whole foot and stand tall, squeezing your glutes at the top.",
      pt: "Empurra o chão com o pé inteiro e levanta-te bem direito, contraindo os glúteos lá em cima.",
    },
  ],
  mistakes: [
    {
      en: "Dropping onto the chair: lower under control the whole way; the chair is a target, not a rest.",
      pt: "Cair na cadeira: desce com controlo até ao fim; a cadeira é um alvo, não um descanso.",
    },
    {
      en: "Knees caving inward as you stand: push them out over your second toes.",
      pt: "Joelhos a cair para dentro ao subir: empurra-os para fora, sobre o segundo dedo de cada pé.",
    },
    {
      en: "Heels lifting: sit further back and keep your weight over the middle of the foot.",
      pt: "Calcanhares a levantar: senta-te mais para trás e mantém o peso no meio do pé.",
    },
  ],
  breathing: {
    en: "Breathe in on the way down, breathe out as you stand.",
    pt: "Inspira ao descer e expira ao levantar.",
  },
  easier: [
    {
      text: {
        en: "Put a cushion on the seat to make it higher, or hold a table's edge with your hands.",
        pt: "Põe uma almofada no assento para o subir, ou segura a beira de uma mesa com as mãos.",
      },
    },
  ],
  harder: [
    { exercise: "bodyweight-squat" },
    {
      text: {
        en: "Use a lower seat, or pause two seconds just above it without touching.",
        pt: "Usa um assento mais baixo, ou faz uma pausa de dois segundos mesmo acima dele sem lhe tocar.",
      },
    },
  ],
  kneeNote: {
    en: "The chair keeps the depth where your knees are comfortable; raise it with a cushion if they complain. Keep the knees tracking over the second toe, never caving in. Mild discomfort up to 3 out of 10 that settles by the next morning is acceptable; sharp or growing pain means stop.",
    pt: "A cadeira mantém a profundidade onde os joelhos estão confortáveis; sobe-a com uma almofada se eles se queixarem. Mantém os joelhos alinhados com o segundo dedo do pé, sem nunca caírem para dentro. Um desconforto ligeiro até 3 em 10 que passa até à manhã seguinte é aceitável; dor aguda ou a aumentar significa parar.",
  },
  figure: {
    facing: "right",
    duration: 4,
    props: [{ kind: "floor" }, { kind: "chair", x: 16 }],
    highlight: ["near-knee", "hip"],
    poses: [
      poseReach(
        {
          hip: { x: 46, y: 54 },
          torso: 180,
          head: 180,
          arm: { near: { upper: 5, lower: 5 }, far: { upper: 5, lower: 5 } },
          leg: FEET,
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 28, y: 68 },
          torso: 140,
          head: 165,
          arm: { near: { upper: 95, lower: 95 }, far: { upper: 95, lower: 95 } },
          leg: FEET,
        },
        "right",
      ),
    ],
  },
  sources: ["lauersen-2014", "american-college-of-sports-medicine-2009"],
};
