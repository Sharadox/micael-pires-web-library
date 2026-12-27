import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

/**
 * The wall push-up: the gentlest push-up, standing and pressing away from a wall.
 *
 * @example
 * WALL_PUSH_UP.title.en; // "Wall Push-Up"
 */
export const WALL_PUSH_UP: TrainingExercise = {
  identifier: "wall-push-up",
  title: { en: "Wall Push-Up", pt: "Flexão na Parede" },
  description: {
    en: "A push-up done standing, with your hands on a wall. It teaches the push-up's straight body and elbow path with only a fraction of your weight, so it is the first step back into pressing.",
    pt: "Uma flexão feita de pé, com as mãos numa parede. Ensina o corpo direito e o caminho dos cotovelos da flexão com apenas uma parte do teu peso, por isso é o primeiro passo para voltar a empurrar.",
  },
  category: "push",
  qualities: ["strength", "endurance"],
  muscles: { primary: ["chest", "triceps", "front-shoulder"], secondary: ["abdominals"] },
  equipment: ["wall"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Stand facing a wall, about an arm's length and a half away, feet hip-width apart.",
      pt: "Fica de pé de frente para uma parede, a cerca de um braço e meio de distância, com os pés à largura da anca.",
    },
    {
      en: "Put your palms on the wall at shoulder height, a little wider than your shoulders.",
      pt: "Põe as palmas das mãos na parede à altura dos ombros, um pouco mais afastadas do que os ombros.",
    },
    {
      en: "Brace your stomach and squeeze your glutes so your body is one straight line from head to heels.",
      pt: "Firma a barriga e contrai os glúteos para o corpo ficar numa linha reta da cabeça aos calcanhares.",
    },
    {
      en: "Bend your elbows to bring your chest toward the wall over two to three seconds, elbows about 45 degrees from your body.",
      pt: "Dobra os cotovelos para levar o peito em direção à parede durante dois a três segundos, com os cotovelos a uns 45 graus do corpo.",
    },
    {
      en: "Push the wall away until your arms are straight, without letting your hips move first.",
      pt: "Empurra a parede até os braços ficarem esticados, sem deixar a anca mexer-se primeiro.",
    },
  ],
  mistakes: [
    {
      en: "Standing too close, so the movement is tiny: step back until the bottom of the movement feels like work.",
      pt: "Ficar demasiado perto, e o movimento fica minúsculo: recua até o fundo do movimento custar um pouco.",
    },
    {
      en: "Hips poking backward or forward: keep the glutes squeezed and the body in one line.",
      pt: "Anca a fugir para trás ou para a frente: mantém os glúteos contraídos e o corpo numa só linha.",
    },
    {
      en: "Shrugging the shoulders up to the ears: keep them low and away from the ears throughout.",
      pt: "Encolher os ombros até às orelhas: mantém-nos baixos e longe das orelhas durante todo o movimento.",
    },
  ],
  breathing: {
    en: "Breathe in as you lean in, breathe out as you push away.",
    pt: "Inspira ao aproximares-te da parede e expira ao empurrar.",
  },
  easier: [
    {
      text: {
        en: "Stand closer to the wall so less of your weight leans on your hands.",
        pt: "Fica mais perto da parede para menos peso se apoiar nas mãos.",
      },
    },
  ],
  harder: [{ exercise: "incline-push-up" }, { exercise: "knee-push-up" }],
  kneeNote: {
    en: "Standing upright with straight legs puts almost no load on the knees. Keep the knees soft rather than locked, and stop if anything hurts sharply.",
    pt: "De pé e com as pernas esticadas, quase não há carga nos joelhos. Mantém os joelhos ligeiramente soltos, sem os bloquear, e para se sentires uma dor aguda.",
  },
  figure: {
    facing: "right",
    duration: 3,
    props: [{ kind: "wall", x: 79.5 }, { kind: "floor" }],
    highlight: ["near-shoulder", "near-elbow"],
    poses: [
      poseReach(
        {
          hip: { x: 46.3, y: 56.2 },
          torso: 160,
          head: 165,
          arm: {
            near: { to: { x: 78.5, y: 41 }, bend: "clockwise" },
            far: { to: { x: 78.5, y: 41 }, bend: "clockwise" },
          },
          leg: {
            near: { to: { x: 34, y: 90 }, bend: "counterclockwise", foot: 90 },
            far: { to: { x: 34, y: 90 }, bend: "counterclockwise", foot: 90 },
          },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 52, y: 58.8 },
          torso: 150,
          head: 155,
          arm: {
            near: { to: { x: 78.5, y: 41 }, bend: "clockwise" },
            far: { to: { x: 78.5, y: 41 }, bend: "clockwise" },
          },
          leg: {
            near: { to: { x: 34, y: 90 }, bend: "counterclockwise", foot: 90 },
            far: { to: { x: 34, y: 90 }, bend: "counterclockwise", foot: 90 },
          },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2009"],
};
