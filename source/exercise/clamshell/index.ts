import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const ANKLE = { x: 68, y: 88 };

/**
 * The clamshell: lying on the side with bent knees and opening the top knee like a shell, to wake up the glutes that
 * keep the knees from caving in.
 *
 * @example
 * CLAMSHELL.category; // "prehab"
 */
export const CLAMSHELL: TrainingExercise = {
  identifier: "clamshell",
  title: { en: "Clamshell", pt: "Concha" },
  description: {
    en: "Lie on your side with your knees bent and feet together, and open the top knee like a shell without rolling back. It switches on the side glutes, the muscles that stop the knee from caving inward when you squat, land or run, so it belongs in the warm-up of every leg day.",
    pt: "Deita-te de lado com os joelhos dobrados e os pés juntos e abre o joelho de cima como uma concha, sem rodar para trás. Ativa os glúteos laterais, os músculos que impedem o joelho de cair para dentro quando agachas, aterras ou corres, por isso faz parte do aquecimento de todos os dias de pernas.",
  },
  category: "prehab",
  qualities: ["strength", "endurance"],
  muscles: { primary: ["glutes", "abductors"], secondary: ["obliques"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: true,
  steps: [
    {
      en: "Lie on your side, head resting on your lower arm, hips and knees bent so your feet line up with your back.",
      pt: "Deita-te de lado, com a cabeça apoiada no braço de baixo e a anca e os joelhos dobrados, de modo que os pés fiquem alinhados com as costas.",
    },
    {
      en: "Stack your hips one on top of the other and rest the top hand on the top hip to feel it stay still.",
      pt: "Põe as ancas uma por cima da outra e pousa a mão de cima na anca de cima para sentires que fica quieta.",
    },
    {
      en: "Keeping the feet together, lift the top knee as far as you can without the hip rolling back; pause one second.",
      pt: "Com os pés juntos, levanta o joelho de cima o mais que conseguires sem a anca rodar para trás; faz uma pausa de um segundo.",
    },
    {
      en: "Lower the knee slowly; finish the side, then turn over.",
      pt: "Baixa o joelho devagar; termina um lado e depois vira-te.",
    },
  ],
  mistakes: [
    {
      en: "Rolling the hips back to lift higher: lift less and keep the top hip stacked over the bottom one.",
      pt: "Rodar a anca para trás para subir mais: sobe menos e mantém a anca de cima por cima da de baixo.",
    },
    {
      en: "Feeling it in the front of the thigh: move the feet a little further behind you and lift from the side of the buttock.",
      pt: "Sentir na frente da coxa: leva os pés um pouco mais para trás e levanta a partir da parte lateral do glúteo.",
    },
    {
      en: "Fast, swinging repetitions: lift and lower slowly, two seconds each way.",
      pt: "Repetições rápidas e balançadas: sobe e desce devagar, dois segundos para cada lado.",
    },
  ],
  breathing: {
    en: "Breathe out as the knee opens, breathe in as it closes.",
    pt: "Expira quando o joelho abre e inspira quando fecha.",
  },
  easier: [
    {
      text: {
        en: "Open the knee only halfway, or do fewer repetitions.",
        pt: "Abre o joelho só até meio, ou faz menos repetições.",
      },
    },
  ],
  harder: [
    { exercise: "side-lying-hip-abduction" },
    {
      text: {
        en: "Hold the top position for three seconds, or keep the feet a little off the floor throughout.",
        pt: "Mantém a posição de cima três segundos, ou mantém os pés um pouco levantados do chão durante toda a série.",
      },
    },
  ],
  kneeNote: {
    en: "This one protects the knees: strong side glutes keep the knee over the second toe in squats and runs. Put a cushion between the knees if they press on each other. Mild discomfort up to 3 out of 10 that settles by the next morning is fine; sharp pain or pain that grows means stop.",
    pt: "Este exercício protege os joelhos: glúteos laterais fortes mantêm o joelho por cima do segundo dedo nos agachamentos e na corrida. Põe uma almofada entre os joelhos se estiverem a apertar-se. Um desconforto ligeiro até 3 em 10, que passa até à manhã seguinte, não faz mal; dor aguda ou que aumenta é sinal para parar.",
  },
  figure: {
    facing: "right",
    duration: 4,
    props: [{ kind: "floor" }],
    highlight: ["hip"],
    poses: [
      poseReach(
        {
          hip: { x: 50, y: 83 },
          torso: -90,
          head: -90,
          arm: { near: { upper: 90, lower: 95 }, far: { upper: -150, lower: 120 } },
          leg: {
            near: { to: ANKLE, bend: "counterclockwise", foot: 160 },
            far: { to: ANKLE, bend: "counterclockwise", foot: 160 },
          },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 50, y: 83 },
          torso: -90,
          head: -90,
          arm: { near: { upper: 95, lower: 100 }, far: { upper: -150, lower: 120 } },
          leg: { near: { upper: 155, lower: 35, foot: 160 }, far: { to: ANKLE, bend: "counterclockwise", foot: 160 } },
        },
        "right",
      ),
    ],
  },
  sources: ["crossley-2016", "lauersen-2014"],
};
