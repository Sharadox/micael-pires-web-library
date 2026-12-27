import type { Pose } from "@sharadox/training-web-library/movement-figure/type";
import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseGround } from "@sharadox/micael-pires-web-library/pose-ground";

const SKIP: Pose = {
  hip: { x: 50, y: 54 },
  torso: 178,
  head: 180,
  arm: { near: { upper: 12, lower: 60 }, far: { upper: 12, lower: 60 } },
  leg: { near: { upper: 6, lower: -4, foot: 40 }, far: { upper: 6, lower: -4, foot: 40 } },
};

/**
 * Skipping without a rope: tiny, quiet hops on the balls of the feet while the wrists turn an imaginary rope; a
 * harder, later option, in short bouts.
 *
 * @example
 * ROPE_FREE_SKIPPING.measure; // "seconds"
 */
export const ROPE_FREE_SKIPPING: TrainingExercise = {
  identifier: "rope-free-skipping",
  title: { en: "Skipping Without a Rope", pt: "Saltar à Corda sem Corda" },
  description: {
    en: "Hop a few centimeters on the balls of your feet, quickly and quietly, while your wrists turn an imaginary rope. It is the boxer's classic for light feet and the calves and Achilles tendons' springiness, but it is impact: it comes only after months of calf and tibialis work, in short bouts, and only while the knees stay calm.",
    pt: "Salta uns centímetros na parte da frente dos pés, depressa e sem barulho, enquanto os pulsos rodam uma corda imaginária. É o clássico dos pugilistas para ter pés leves e dar elasticidade às pernas e aos tendões de Aquiles, mas tem impacto: só entra depois de meses de trabalho de gémeos e tibiais, em blocos curtos, e só enquanto os joelhos estiverem calmos.",
  },
  category: "agility",
  qualities: ["agility", "cardio", "power", "endurance"],
  muscles: { primary: ["calves", "foot", "heart-and-lungs"], secondary: ["tibialis", "quadriceps", "forearm"] },
  equipment: ["floor"],
  measure: "seconds",
  perSide: false,
  steps: [
    {
      en: "Stand on a forgiving surface (wooden floor or a mat, never concrete), feet together, elbows by your sides, hands by your hips.",
      pt: "Fica num piso que amorteça (madeira ou um tapete, nunca cimento), com os pés juntos, os cotovelos junto ao corpo e as mãos junto às ancas.",
    },
    {
      en: "Turn small circles with your wrists as if holding a rope.",
      pt: "Faz pequenos círculos com os pulsos, como se segurasses uma corda.",
    },
    {
      en: "Hop just high enough to pass the rope, a few centimeters, landing on the balls of the feet with soft knees and the heels just off the floor.",
      pt: "Salta só o suficiente para a corda passar, uns centímetros, e aterra na parte da frente dos pés, com os joelhos soltos e os calcanhares logo acima do chão.",
    },
    {
      en: "Keep a quiet, even rhythm for the bout, then rest; stop early if landings get loud.",
      pt: "Mantém um ritmo silencioso e regular durante o bloco e depois descansa; para mais cedo se as aterragens ficarem barulhentas.",
    },
  ],
  mistakes: [
    {
      en: "Jumping high and landing loud: smaller hops; quiet landings mean soft knees and ankles.",
      pt: "Saltar alto e aterrar com barulho: saltos mais pequenos; aterragens silenciosas querem dizer joelhos e tornozelos a amortecer.",
    },
    {
      en: "Landing flat on the heels: land on the balls of the feet, heels hovering.",
      pt: "Aterrar com os calcanhares: aterra na parte da frente dos pés, com os calcanhares no ar.",
    },
    {
      en: "Doing it too soon or for too long: add it only after the Foundation phase, in bouts of 20–30 seconds.",
      pt: "Fazer cedo demais ou durante muito tempo: junta-o só depois da fase de Base, em blocos de 20 a 30 segundos.",
    },
  ],
  breathing: {
    en: "Breathe in rhythm with the hops, never holding your breath.",
    pt: "Respira ao ritmo dos saltos, sem nunca prender a respiração.",
  },
  easier: [
    { exercise: "boxer-shuffle" },
    {
      text: {
        en: "Bounce on the balls of the feet without leaving the floor (heels lifting and lowering quickly).",
        pt: "Faz pequenos balanços na parte da frente dos pés sem sair do chão (calcanhares a subir e a descer depressa).",
      },
    },
  ],
  harder: [
    {
      text: {
        en: "Alternate feet like a light jog on the spot, then longer bouts.",
        pt: "Alterna os pés como numa corrida leve no lugar e depois faz blocos mais longos.",
      },
    },
  ],
  kneeNote: {
    en: "This is the plan's only jumping: skip it whenever the knees ache, land softly with knees over the toes, and keep it short; tendons need weeks to get used to impact. Mild discomfort up to 3 out of 10 that settles by the next morning is fine; sharp pain or pain that grows means stop.",
    pt: "Estes são os únicos saltos do plano: não os faças quando os joelhos doerem, aterra suavemente com os joelhos por cima dos pés e mantém os blocos curtos; os tendões precisam de semanas para se habituarem ao impacto. Um desconforto ligeiro até 3 em 10, que passa até à manhã seguinte, não faz mal; dor aguda ou que aumenta é sinal para parar.",
  },
  figure: {
    facing: "right",
    duration: 1,
    props: [{ kind: "floor" }],
    highlight: ["near-ankle"],
    poses: [
      poseGround(SKIP, "right"),
      poseGround(
        {
          ...SKIP,
          arm: { near: { upper: 18, lower: 75 }, far: { upper: 18, lower: 75 } },
          leg: { near: { upper: 3, lower: -2, foot: 30 }, far: { upper: 3, lower: -2, foot: 30 } },
        },
        "right",
        2,
      ),
    ],
  },
  sources: ["nielsen-2014", "american-college-of-sports-medicine-2011"],
};
