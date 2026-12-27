import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

/**
 * The elevated pike push-up: a pike push-up with the feet on a chair, nearer to a handstand push-up.
 *
 * @example
 * ELEVATED_PIKE_PUSH_UP.title.en; // "Elevated Pike Push-Up"
 */
export const ELEVATED_PIKE_PUSH_UP: TrainingExercise = {
  identifier: "elevated-pike-push-up",
  title: { en: "Elevated Pike Push-Up", pt: "Flexão em Pique com Pés Elevados" },
  description: {
    en: "A pike push-up with your feet on a sturdy chair, so more of your weight is over your hands. It is the zero-equipment road toward a handstand push-up and serious shoulder strength.",
    pt: "Uma flexão em pique com os pés numa cadeira firme, para mais peso ficar sobre as mãos. É o caminho sem material para a flexão em pino e para ombros realmente fortes.",
  },
  category: "push",
  qualities: ["strength", "muscle-growth"],
  muscles: { primary: ["front-shoulder", "side-shoulder", "triceps"], secondary: ["upper-back", "abdominals"] },
  equipment: ["chair", "floor"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Put a sturdy chair against a wall so it cannot slide, and kneel in front of it, facing away.",
      pt: "Encosta uma cadeira firme a uma parede, para não escorregar, e ajoelha-te à frente dela, de costas para ela.",
    },
    {
      en: "Put your hands on the floor and place your feet on the seat one at a time, then walk your hands back until your hips are over your shoulders.",
      pt: "Põe as mãos no chão e coloca os pés no assento, um de cada vez; depois recua as mãos até a anca ficar por cima dos ombros.",
    },
    {
      en: "Bend your elbows to lower the top of your head toward the floor just in front of your hands, over two to three seconds.",
      pt: "Dobra os cotovelos para levar o topo da cabeça ao chão, logo à frente das mãos, durante dois a três segundos.",
    },
    {
      en: "Stop a few centimeters above the floor, then press back up to straight arms.",
      pt: "Para a poucos centímetros do chão e depois empurra de volta até esticar os braços.",
    },
    {
      en: "To come out, step down one foot at a time and kneel.",
      pt: "Para sair, desce um pé de cada vez e ajoelha-te.",
    },
  ],
  mistakes: [
    {
      en: "A chair that can slide or tip: brace it against a wall, on a floor that is not slippery.",
      pt: "Uma cadeira que pode escorregar ou virar: encosta-a a uma parede, num chão que não escorregue.",
    },
    {
      en: "Arching the lower back: brace the stomach and keep the hips stacked over the shoulders.",
      pt: "Arquear a zona lombar: firma a barriga e mantém a anca alinhada por cima dos ombros.",
    },
    {
      en: "Going down further than you can push back up: stop where you can still press up under control.",
      pt: "Descer mais do que consegues voltar a subir: para onde ainda consegues empurrar com controlo.",
    },
  ],
  breathing: {
    en: "Breathe in as you lower, breathe out as you press up.",
    pt: "Inspira ao descer e expira ao empurrar para cima.",
  },
  easier: [{ exercise: "pike-push-up" }],
  harder: [
    {
      text: {
        en: "Raise the feet higher, then work toward a handstand push-up against a wall.",
        pt: "Eleva mais os pés e depois avança para a flexão em pino contra a parede.",
      },
    },
  ],
  kneeNote: {
    en: "The knees bend a little and carry little load. Get on and off the chair slowly and kneel on a towel. Stop if anything hurts sharply, or if pain grows past 3 out of 10.",
    pt: "Os joelhos dobram um pouco e levam pouca carga. Sobe e desce da cadeira devagar e ajoelha-te numa toalha. Para se sentires uma dor aguda, ou se a dor passar de 3 em 10.",
  },
  figure: {
    facing: "right",
    duration: 3.5,
    props: [{ kind: "chair", x: 20 }, { kind: "floor" }],
    highlight: ["near-shoulder"],
    poses: [
      poseReach(
        {
          hip: { x: 52, y: 40 },
          torso: 5,
          head: 5,
          arm: { near: { to: { x: 58, y: 90 }, bend: "clockwise" }, far: { to: { x: 58, y: 90 }, bend: "clockwise" } },
          leg: {
            near: { to: { x: 28, y: 65 }, bend: "counterclockwise", foot: 30 },
            far: { to: { x: 28, y: 65 }, bend: "counterclockwise", foot: 30 },
          },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 55, y: 55 },
          torso: 20,
          head: 20,
          arm: { near: { to: { x: 58, y: 90 }, bend: "clockwise" }, far: { to: { x: 58, y: 90 }, bend: "clockwise" } },
          leg: {
            near: { to: { x: 28, y: 65 }, bend: "counterclockwise", foot: 30 },
            far: { to: { x: 28, y: 65 }, bend: "counterclockwise", foot: 30 },
          },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2009"],
};
