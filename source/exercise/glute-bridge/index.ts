import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const ARMS_ON_FLOOR = {
  near: { to: { x: 40, y: 89 }, bend: "counterclockwise" },
  far: { to: { x: 40, y: 89 }, bend: "counterclockwise" },
} as const;
const FEET = {
  near: { to: { x: 64, y: 89 }, bend: "counterclockwise", foot: 90 },
  far: { to: { x: 64, y: 89 }, bend: "counterclockwise", foot: 90 },
} as const;

/**
 * The glute bridge: lying on your back, lift your hips by squeezing your glutes. The safest first strength exercise
 * for the back of the hips, and a friend of sore knees.
 *
 * @example
 * GLUTE_BRIDGE.title.en; // "Glute Bridge"
 */
export const GLUTE_BRIDGE: TrainingExercise = {
  identifier: "glute-bridge",
  title: { en: "Glute Bridge", pt: "Ponte de Glúteos" },
  description: {
    en: "Lying on your back with your knees bent, you lift your hips until your body is a straight line from shoulders to knees. It wakes up and strengthens the glutes, which steady the knee and take load off it in every step, squat and run.",
    pt: "Deitado de costas com os joelhos dobrados, sobes a anca até o corpo formar uma linha reta dos ombros aos joelhos. Acorda e fortalece os glúteos, que estabilizam o joelho e lhe tiram carga em cada passo, agachamento e corrida.",
  },
  category: "legs",
  qualities: ["strength", "endurance"],
  muscles: { primary: ["glutes", "hamstrings"], secondary: ["lower-back", "abdominals", "adductors"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Lie on your back with your knees bent and your feet flat, hip-width apart, heels about a hand's length from your glutes.",
      pt: "Deita-te de costas com os joelhos dobrados e os pés bem apoiados, à largura da anca, com os calcanhares a cerca de um palmo dos glúteos.",
    },
    {
      en: "Rest your arms on the floor beside you, palms down, and gently brace your stomach so your lower back doesn't arch.",
      pt: "Pousa os braços no chão ao lado do corpo, palmas para baixo, e firma levemente a barriga para a zona lombar não arquear.",
    },
    {
      en: "Push through your heels and squeeze your glutes to lift your hips until shoulders, hips and knees form one line.",
      pt: "Empurra o chão com os calcanhares e contrai os glúteos para subir a anca até ombros, anca e joelhos ficarem em linha.",
    },
    {
      en: "Hold the top for one to two seconds, then lower your hips slowly, for about two seconds, until they just touch the floor.",
      pt: "Mantém em cima um a dois segundos e depois desce a anca devagar, durante uns dois segundos, até tocar levemente no chão.",
    },
  ],
  mistakes: [
    {
      en: "Arching the lower back to go higher: stop when your body is straight and let the glutes, not the back, do the lift.",
      pt: "Arquear a zona lombar para subir mais: para quando o corpo estiver reto e deixa os glúteos, não as costas, fazer a subida.",
    },
    {
      en: "Knees falling in or flopping out: keep them in line with your second toe, as if holding a ball between them loosely.",
      pt: "Joelhos a cair para dentro ou a abrir para fora: mantém-nos alinhados com o segundo dedo do pé, como se segurasses uma bola entre eles sem apertar.",
    },
    {
      en: "Feeling it mostly in the back of the thighs (hamstring cramps): bring your heels a little closer to your glutes.",
      pt: "Sentir sobretudo a parte de trás das coxas (cãibras nos isquiotibiais): aproxima um pouco os calcanhares dos glúteos.",
    },
  ],
  breathing: {
    en: "Breathe out as you lift, breathe in as you lower.",
    pt: "Expira ao subir e inspira ao descer.",
  },
  easier: [
    {
      text: {
        en: "Lift only halfway and hold each top for two seconds, until the full range feels easy.",
        pt: "Sobe só até meio e mantém dois segundos em cima, até a amplitude completa ficar fácil.",
      },
    },
  ],
  harder: [{ exercise: "hip-thrust" }, { exercise: "single-leg-glute-bridge" }],
  kneeNote: {
    en: "One of the kindest exercises for the knees: the knee barely moves while the hips work. Keep the knees over the second toe; mild discomfort up to 3 out of 10 that settles by the next morning is acceptable, sharp or growing pain means stop.",
    pt: "Um dos exercícios mais amigos dos joelhos: o joelho quase não se mexe enquanto a anca trabalha. Mantém os joelhos sobre o segundo dedo do pé; um desconforto ligeiro até 3 em 10 que passa até à manhã seguinte é aceitável, dor aguda ou a aumentar significa parar.",
  },
  figure: {
    facing: "right",
    duration: 3,
    props: [{ kind: "floor" }],
    highlight: ["hip"],
    poses: [
      poseReach({ hip: { x: 40, y: 85 }, torso: -90, head: -90, arm: ARMS_ON_FLOOR, leg: FEET }, "right"),
      poseReach({ hip: { x: 40, y: 72 }, torso: -62.5, head: -90, arm: ARMS_ON_FLOOR, leg: FEET }, "right"),
    ],
  },
  sources: ["crossley-2016", "lauersen-2014"],
};
