import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

/**
 * Downward dog: hands and feet on the floor, hips high, a stretch for the calves, hamstrings, back and shoulders.
 *
 * @example
 * DOWNWARD_DOG.title.en; // "Downward Dog"
 */
export const DOWNWARD_DOG: TrainingExercise = {
  identifier: "downward-dog",
  title: { en: "Downward Dog", pt: "Cão a Olhar para Baixo" },
  description: {
    en: "An upside-down V: hands and feet on the floor, hips pushed high. It stretches the calves, hamstrings and back, opens the shoulders and gently strengthens the arms.",
    pt: "Um V virado ao contrário: mãos e pés no chão, anca empurrada para cima. Alonga as barrigas das pernas, os isquiotibiais e as costas, abre os ombros e fortalece um pouco os braços.",
  },
  category: "mobility",
  qualities: ["flexibility", "mobility", "strength"],
  muscles: { primary: ["calves", "hamstrings", "lats"], secondary: ["front-shoulder", "triceps", "lower-back"] },
  equipment: ["floor"],
  measure: "seconds",
  perSide: false,
  steps: [
    {
      en: "Start on hands and knees, hands a little ahead of your shoulders, fingers spread.",
      pt: "Começa de gatas, com as mãos um pouco à frente dos ombros e os dedos abertos.",
    },
    {
      en: "Tuck your toes and lift your knees, pushing your hips up and back into an upside-down V.",
      pt: "Apoia a ponta dos pés e levanta os joelhos, empurrando a anca para cima e para trás até formares um V invertido.",
    },
    {
      en: "Keep the knees bent at first and make the back long; press the floor away so your head sits between your arms.",
      pt: "Mantém os joelhos dobrados no início e alonga as costas; empurra o chão para que a cabeça fique entre os braços.",
    },
    {
      en: "Slowly let the heels sink toward the floor, pedaling one heel then the other, and hold 20 to 40 seconds.",
      pt: "Deixa os calcanhares descer devagar em direção ao chão, alternando um e outro, e mantém 20 a 40 segundos.",
    },
  ],
  mistakes: [
    {
      en: "Rounding the back to get the heels down: bend the knees more; a long back matters more than straight legs.",
      pt: "Arredondar as costas para pôr os calcanhares no chão: dobra mais os joelhos; costas compridas importam mais do que pernas esticadas.",
    },
    {
      en: "Sinking into the shoulders with the chest hanging: push the floor away and spread the shoulder blades.",
      pt: "Afundar nos ombros com o peito pendurado: empurra o chão e afasta as omoplatas.",
    },
    {
      en: "Locking the knees hard backward: keep a soft bend in them.",
      pt: "Trancar os joelhos para trás com força: mantém-nos ligeiramente dobrados.",
    },
  ],
  breathing: {
    en: "Long, slow breaths; with each breath out, let the hips rise a little higher.",
    pt: "Respirações longas e lentas; a cada expiração, deixa a anca subir um pouco mais.",
  },
  easier: [
    { exercise: "childs-pose" },
    {
      text: {
        en: "Hands on a table or the seat of a sturdy chair, walking the feet back until the back is long.",
        pt: "Mãos numa mesa ou no assento de uma cadeira firme, recuando com os pés até as costas ficarem compridas.",
      },
    },
  ],
  harder: [{ exercise: "pike-push-up" }],
  kneeNote: {
    en: "Never force the knees straight or push them backward; keep them soft and bent as much as the hamstrings need. Calf or hamstring stretch is fine; pain behind the knee is not.",
    pt: "Nunca forces os joelhos a esticar nem os empurres para trás; mantém-nos soltos e tão dobrados quanto os isquiotibiais precisarem. Sentir o alongamento na barriga da perna ou na coxa é normal; dor atrás do joelho não é.",
  },
  figure: {
    facing: "right",
    duration: 30,
    props: [{ kind: "floor" }],
    highlight: ["near-ankle", "near-shoulder"],
    poses: [
      poseReach(
        {
          hip: { x: 42, y: 50 },
          torso: 38.7,
          head: 25,
          arm: { near: { to: { x: 74, y: 90 }, bend: "clockwise" }, far: { to: { x: 74, y: 90 }, bend: "clockwise" } },
          leg: {
            near: { to: { x: 36, y: 86 }, bend: "counterclockwise", foot: 60 },
            far: { to: { x: 36, y: 86 }, bend: "counterclockwise", foot: 60 },
          },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2011"],
};
