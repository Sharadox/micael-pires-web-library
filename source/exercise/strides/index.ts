import type { Leg, Limb, Pose } from "@sharadox/training-web-library/movement-figure/type";
import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseGround } from "@sharadox/micael-pires-web-library/pose-ground";

const stride = (front: "near" | "far", lean: number, reach: number): Pose => {
  const forward: Leg = { upper: reach, lower: 5, foot: 95 };
  const back: Leg = { upper: -20, lower: -75, foot: 10 };
  const swingForward: Limb = { upper: 35, lower: 130 };
  const swingBack: Limb = { upper: -35, lower: 45 };
  return poseGround(
    {
      hip: { x: 50, y: 54 },
      torso: lean,
      head: 178,
      arm: front === "near" ? { near: swingBack, far: swingForward } : { near: swingForward, far: swingBack },
      leg: front === "near" ? { near: forward, far: back } : { near: back, far: forward },
    },
    "right",
  );
};

/**
 * Strides: short, smooth accelerations to about 80% of top speed, which teach fast, relaxed running without the
 * strain of sprints.
 *
 * @example
 * STRIDES.measure; // "seconds"
 */
export const STRIDES: TrainingExercise = {
  identifier: "strides",
  title: { en: "Strides", pt: "Acelerações" },
  description: {
    en: "Fifteen to twenty seconds of smooth acceleration to about 80% of your top speed, then an easy walk back. They teach the legs to run fast and relaxed, improve running form and add a little speed and power, without the strain of sprinting.",
    pt: "Quinze a vinte segundos de aceleração progressiva até cerca de 80% da velocidade máxima, seguidos de uma caminhada fácil de volta. Ensinam as pernas a correr depressa e descontraídas, melhoram a técnica de corrida e dão um pouco de velocidade e potência, sem o esforço de um sprint.",
  },
  category: "cardio",
  qualities: ["cardio", "power", "agility"],
  muscles: { primary: ["heart-and-lungs", "calves", "hamstrings"], secondary: ["glutes", "quadriceps", "hip-flexors"] },
  equipment: ["outdoors"],
  measure: "seconds",
  perSide: false,
  steps: [
    {
      en: "Do them at the end of an easy run, when warm, on a flat, soft stretch of 60 to 80 meters (grass is ideal).",
      pt: "Faz no fim de uma corrida fácil, já aquecido, num troço plano e macio de 60 a 80 metros (a relva é ideal).",
    },
    {
      en: "Start at a jog and build speed smoothly over about 10 seconds, to around 80% of your fastest.",
      pt: "Começa a trotar e aumenta a velocidade de forma progressiva durante cerca de 10 segundos, até uns 80% do teu máximo.",
    },
    {
      en: "Hold it relaxed for a few seconds: tall, quick light steps, loose shoulders and hands, then ease off gradually.",
      pt: "Mantém de forma descontraída durante alguns segundos: corpo direito, passos rápidos e leves, ombros e mãos soltos, e depois abranda aos poucos.",
    },
    {
      en: "Walk back to the start, fully recovered (about a minute), before the next one.",
      pt: "Volta ao início a caminhar, totalmente recuperado (cerca de um minuto), antes da próxima.",
    },
  ],
  mistakes: [
    {
      en: "Turning them into all-out sprints: 80% should feel fast but smooth and controlled, never straining.",
      pt: "Transformá-las em sprints no máximo: 80% deve parecer rápido mas fluido e controlado, nunca em esforço.",
    },
    {
      en: "Starting or stopping abruptly: build up and ease off over several steps.",
      pt: "Começar ou parar de repente: aumenta e abranda ao longo de vários passos.",
    },
    {
      en: "Short rests: walk all the way back; each stride should feel as fresh as the first.",
      pt: "Descansos curtos: volta a caminhar até ao início; cada aceleração deve parecer tão fresca como a primeira.",
    },
  ],
  breathing: {
    en: "Let breathing follow the effort; it should settle fully during the walk back.",
    pt: "Deixa a respiração acompanhar o esforço; deve acalmar por completo na caminhada de volta.",
  },
  easier: [
    { exercise: "easy-run" },
    {
      text: {
        en: "Accelerate only to about 60–70%, for 10 to 15 seconds.",
        pt: "Acelera só até cerca de 60 a 70%, durante 10 a 15 segundos.",
      },
    },
  ],
  harder: [
    {
      text: {
        en: "Six to eight strides, or strides up a gentle slope (uphill is kinder to the knees than flat sprinting).",
        pt: "Seis a oito acelerações, ou acelerações numa subida suave (a subir é mais amigo dos joelhos do que acelerar em plano).",
      },
    },
  ],
  kneeNote: {
    en: "Only on soft, flat ground and only after the easy run has warmed you; never downhill. Faster running loads the knees more, so skip strides on any day the knees ache, and stop at once on sharp pain.",
    pt: "Só em piso macio e plano e só depois de a corrida fácil te ter aquecido; nunca a descer. Correr mais depressa carrega mais os joelhos, por isso salta as acelerações em qualquer dia em que os joelhos doam e para logo se sentires uma dor aguda.",
  },
  figure: {
    facing: "right",
    duration: 1,
    props: [{ kind: "floor" }, { kind: "path", from: { x: 5, y: 90 }, to: { x: 95, y: 90 } }],
    highlight: ["near-knee", "hip"],
    poses: [stride("near", 166, 42), stride("far", 166, 42)],
  },
  sources: ["nielsen-2014"],
};
