import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

/**
 * The wall sit: back flat on a wall, knees bent, held still. Isometric thigh endurance at an angle you choose, often
 * well tolerated by sore knees.
 *
 * @example
 * WALL_SIT.measure; // "seconds"
 */
export const WALL_SIT: TrainingExercise = {
  identifier: "wall-sit",
  title: { en: "Wall Sit", pt: "Cadeira na Parede" },
  description: {
    en: "With your back flat against a wall, you slide down until your knees are bent and hold still, as if sitting on an invisible chair. Holding without moving builds thigh endurance, and staying at a pain-free angle lets sensitive knees get stronger without the friction of repeated bending.",
    pt: "Com as costas bem encostadas a uma parede, desces até os joelhos ficarem dobrados e ficas parado, como se estivesses sentado numa cadeira invisível. Manter sem mexer dá resistência às coxas, e ficar num ângulo sem dor deixa os joelhos sensíveis ganharem força sem o atrito de dobrar vezes sem conta.",
  },
  category: "legs",
  qualities: ["endurance", "strength"],
  muscles: { primary: ["quadriceps"], secondary: ["glutes", "adductors", "calves"] },
  equipment: ["wall"],
  measure: "seconds",
  perSide: false,
  steps: [
    {
      en: "Stand with your back against a wall and walk your feet about two foot-lengths forward, hip-width apart.",
      pt: "Encosta as costas a uma parede e avança os pés cerca de dois comprimentos de pé, à largura da anca.",
    },
    {
      en: "Slide your back down the wall until your knees are bent to an angle that feels comfortable; start high.",
      pt: "Desliza as costas pela parede até os joelhos dobrarem num ângulo confortável; começa alto.",
    },
    {
      en: "Check that your knees are over your ankles (not past the toes) and pointing at your second toes.",
      pt: "Confirma que os joelhos estão por cima dos tornozelos (não à frente dos dedos) e apontados para o segundo dedo de cada pé.",
    },
    {
      en: "Hold, breathing steadily, with the weight on your heels; slide back up the wall to finish.",
      pt: "Mantém a respirar com calma, com o peso nos calcanhares; sobe a deslizar pela parede para acabar.",
    },
  ],
  mistakes: [
    {
      en: "Going straight to thighs level with the floor: start with a gentle bend and lower a little over the weeks.",
      pt: "Ir logo para as coxas paralelas ao chão: começa com uma flexão suave e desce um pouco ao longo das semanas.",
    },
    {
      en: "Feet too close, so the knees push past the toes: walk the feet out until the shins are vertical.",
      pt: "Pés demasiado perto, com os joelhos a passar à frente dos dedos: afasta os pés até as canelas ficarem verticais.",
    },
    {
      en: "Holding your breath or pressing your hands on your thighs: breathe calmly and let your arms hang or cross them.",
      pt: "Prender a respiração ou apoiar as mãos nas coxas: respira com calma e deixa os braços pendurados ou cruzados.",
    },
  ],
  breathing: {
    en: "Breathe slowly and steadily through the whole hold; never hold your breath.",
    pt: "Respira devagar e de forma regular durante todo o tempo; nunca prendas a respiração.",
  },
  easier: [
    {
      text: {
        en: "Stay higher, with only a slight knee bend, and hold for shorter sets.",
        pt: "Fica mais alto, com os joelhos só um pouco dobrados, e faz séries mais curtas.",
      },
    },
  ],
  harder: [
    {
      text: {
        en: "Lower toward thighs level with the floor, if pain-free, or shift more weight onto one leg.",
        pt: "Desce em direção às coxas paralelas ao chão, se não doer, ou passa mais peso para uma perna.",
      },
    },
    { exercise: "split-squat" },
  ],
  kneeNote: {
    en: "Find the angle where your knees feel calm and hold there: holding still is often easier on sore knees than moving. Keep the knees over the ankles and in line with the second toe. Mild discomfort up to 3 out of 10 that settles by the next morning is acceptable; sharp or growing pain means slide up higher or stop.",
    pt: "Encontra o ângulo em que os joelhos estão tranquilos e fica aí: manter parado costuma ser mais fácil para joelhos sensíveis do que mexer. Mantém os joelhos por cima dos tornozelos e alinhados com o segundo dedo do pé. Um desconforto ligeiro até 3 em 10 que passa até à manhã seguinte é aceitável; dor aguda ou a aumentar significa subir mais ou parar.",
  },
  figure: {
    facing: "right",
    duration: 3,
    props: [{ kind: "floor" }, { kind: "wall", x: 18 }],
    highlight: ["near-knee"],
    poses: [
      poseReach(
        {
          hip: { x: 25, y: 65 },
          torso: 180,
          head: 180,
          arm: { near: { upper: 5, lower: 5 }, far: { upper: 5, lower: 5 } },
          leg: {
            near: { to: { x: 44, y: 90 }, bend: "counterclockwise", foot: 90 },
            far: { to: { x: 44, y: 90 }, bend: "counterclockwise", foot: 90 },
          },
        },
        "right",
      ),
    ],
  },
  sources: ["crossley-2016"],
};
