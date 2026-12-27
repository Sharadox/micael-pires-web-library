import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseGround } from "@sharadox/micael-pires-web-library/pose-ground";

/**
 * The reverse snow angel: lying face down and sweeping the hovering arms from the hips to overhead and back.
 *
 * @example
 * REVERSE_SNOW_ANGEL.title.en; // "Reverse Snow Angel"
 */
export const REVERSE_SNOW_ANGEL: TrainingExercise = {
  identifier: "reverse-snow-angel",
  title: { en: "Reverse Snow Angel", pt: "Anjo na Neve Invertido" },
  description: {
    en: "Lying face down with the arms hovering just off the floor, sweep them in a wide arc from your hips to overhead and back, like a snow angel face down. It builds endurance in the upper back and the rotator cuff through the whole range of the shoulder, a good partner for push-ups and boxing. The arms are the only weight, so slow sweeps and long sets do the work.",
    pt: "Deitado de barriga para baixo, com os braços a pairar logo acima do chão, varre-os num arco largo das ancas até acima da cabeça e de volta, como um anjo na neve ao contrário. Dá resistência à parte de cima das costas e à coifa dos rotadores em toda a amplitude do ombro, um bom par para as flexões e o boxe. O único peso são os braços, por isso movimentos lentos e séries longas fazem o trabalho.",
  },
  category: "pull",
  qualities: ["endurance", "mobility"],
  muscles: { primary: ["upper-back", "rear-shoulder"], secondary: ["side-shoulder", "lower-back"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Lie face down on a mat, forehead on a folded towel, arms by your sides with palms facing the floor.",
      pt: "Deita-te de barriga para baixo num tapete, com a testa numa toalha dobrada e os braços ao lado do corpo, palmas viradas para o chão.",
    },
    {
      en: "Pull your shoulder blades down and lift your hands a few centimeters off the floor.",
      pt: "Leva as omoplatas para baixo e levanta as mãos uns centímetros do chão.",
    },
    {
      en: "Keeping the arms straight and hovering, sweep them out to the sides and up overhead in four slow seconds, turning the thumbs up as they pass your shoulders.",
      pt: "Com os braços esticados e no ar, leva-os para os lados e acima da cabeça em quatro segundos lentos, rodando os polegares para cima quando passam pelos ombros.",
    },
    {
      en: "Sweep them back down to your hips the same way, still off the floor; that is one repetition.",
      pt: "Traz os braços de volta às ancas pelo mesmo caminho, sempre no ar; isso é uma repetição.",
    },
  ],
  mistakes: [
    {
      en: "Letting the hands touch down to rest: keep them hovering; if you can't, make the arc smaller.",
      pt: "Pousar as mãos para descansar: mantém-nas no ar; se não conseguires, faz um arco mais pequeno.",
    },
    {
      en: "Arching the lower back to lift higher: keep the chest and hips down and the stomach gently braced.",
      pt: "Arquear a zona lombar para subir mais: mantém o peito e a anca em baixo e a barriga ligeiramente firme.",
    },
    {
      en: "Rushing the sweep: take four seconds each way.",
      pt: "Fazer o movimento à pressa: demora quatro segundos para cada lado.",
    },
  ],
  breathing: {
    en: "Breathe in as the arms go overhead, breathe out as they come back.",
    pt: "Inspira quando os braços sobem acima da cabeça e expira quando voltam.",
  },
  easier: [
    { exercise: "prone-y-t-w-raise" },
    {
      text: {
        en: "Bend the elbows a little and sweep only to shoulder height.",
        pt: "Dobra um pouco os cotovelos e leva os braços só até à altura dos ombros.",
      },
    },
  ],
  harder: [
    {
      text: {
        en: "Pause two seconds at the top and at the bottom of every sweep.",
        pt: "Faz uma pausa de dois segundos em cima e em baixo em cada movimento.",
      },
    },
    { exercise: "table-scapular-pull" },
  ],
  kneeNote: {
    en: "Lying face down presses the kneecaps on the floor: put a mat or a folded towel under them. Mild discomfort up to 3 out of 10 that settles by the next morning is fine; sharp pain or pain that grows means stop.",
    pt: "Deitado de barriga para baixo, as rótulas ficam apoiadas no chão: põe um tapete ou uma toalha dobrada por baixo. Um desconforto ligeiro até 3 em 10, que passa até à manhã seguinte, não faz mal; dor aguda ou que aumenta é sinal para parar.",
  },
  figure: {
    facing: "right",
    duration: 6,
    props: [{ kind: "floor" }],
    highlight: ["near-shoulder"],
    poses: [
      poseGround(
        {
          hip: { x: 42, y: 80 },
          torso: 91,
          head: 92,
          arm: { near: { upper: -96, lower: -96 }, far: { upper: -96, lower: -96 } },
          leg: { near: { upper: -90, lower: -90, foot: -60 }, far: { upper: -90, lower: -90, foot: -60 } },
        },
        "right",
      ),
      poseGround(
        {
          hip: { x: 42, y: 80 },
          torso: 91,
          head: 92,
          arm: { near: { upper: -264, lower: -264 }, far: { upper: -264, lower: -264 } },
          leg: { near: { upper: -90, lower: -90, foot: -60 }, far: { upper: -90, lower: -90, foot: -60 } },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2009"],
};
