import type { TrainingGuidance } from "@sharadox/micael-pires-web-library/training-guidance/type";

/**
 * The short texts the training application shows beside the plan: how to use it, the pain rule, when to see a
 * physiotherapist, how to progress, deloads, warming up, breathing, running, pulling without a bar, rest, sleep,
 * and that none of it is medical advice.
 *
 * @example
 * TRAINING_GUIDANCE.find((entry) => entry.identifier === "pain-rule")?.title.en; // "The Pain Rule"
 */
export const TRAINING_GUIDANCE: readonly TrainingGuidance[] = [
  {
    identifier: "how-to-use",
    title: { en: "How to Use the Plan", pt: "Como Usar o Plano" },
    paragraphs: [
      {
        en: "Each day shows its sessions in order. Open a session, do its blocks from top to bottom, and tick each set as you finish it; the statistics fill in from your ticks. Every exercise has its steps, the usual mistakes, an easier and a harder version, and a drawing of the movement.",
        pt: "Cada dia mostra as suas sessões por ordem. Abre uma sessão, faz os blocos de cima para baixo e marca cada série quando a acabares; as estatísticas preenchem-se com as tuas marcas. Cada exercício tem os passos, os erros habituais, uma versão mais fácil e uma mais difícil, e um desenho do movimento.",
      },
      {
        en: 'Numbers like 8–12 are a range: start at the bottom and work up. "2 in reserve" means stopping when you could still do two more good repetitions. After each session, rate how hard it felt (1–10) and any pain (0–10).',
        pt: 'Números como 8–12 são um intervalo: começa pelo mais baixo e vai subindo. "2 de reserva" quer dizer parar quando ainda conseguias fazer mais duas repetições bem feitas. Depois de cada sessão, avalia o esforço (1 a 10) e qualquer dor (0 a 10).',
      },
      {
        en: "Missed a day? Carry on with the next one; never double up to catch up.",
        pt: "Falhaste um dia? Segue com o seguinte; nunca faças dois de uma vez para compensar.",
      },
    ],
  },
  {
    identifier: "pain-rule",
    title: { en: "The Pain Rule", pt: "A Regra da Dor" },
    paragraphs: [
      {
        en: "Mild discomfort up to 3 out of 10 during exercise is acceptable if it has settled by the next morning. Sharp pain, pain above 3, pain that grows during the session, or pain that is worse the next morning means stop that exercise and use its easier version next time.",
        pt: "Um desconforto ligeiro até 3 em 10 durante o exercício é aceitável se tiver passado na manhã seguinte. Dor aguda, dor acima de 3, dor que aumenta durante a sessão, ou dor pior na manhã seguinte quer dizer parar esse exercício e usar a versão mais fácil da próxima vez.",
      },
      {
        en: "For the knees: keep the knee in line with the second toe, never caving inward, and go only as deep as stays pain-free. A rating of 4 or more in the application shows this rule again.",
        pt: "Para os joelhos: mantém o joelho alinhado com o segundo dedo do pé, nunca a fugir para dentro, e desce só até onde não houver dor. Uma avaliação de 4 ou mais na aplicação volta a mostrar esta regra.",
      },
    ],
    sources: ["silbernagel-2007", "crossley-2016"],
  },
  {
    identifier: "physiotherapist",
    title: { en: "When to See a Physiotherapist", pt: "Quando Ir a um Fisioterapeuta" },
    paragraphs: [
      {
        en: "See a physiotherapist or a doctor if knee pain returns session after session, if a joint shows swelling, if a knee gives way or locks, if pain wakes you at night, or if pain lasts more than 48 hours after training.",
        pt: "Vai a um fisioterapeuta ou a um médico se a dor no joelho voltar sessão após sessão, se uma articulação inchar, se um joelho falhar ou bloquear, se a dor te acordar à noite, ou se a dor durar mais de 48 horas depois do treino.",
      },
      {
        en: "The same goes for any old injury coming back. Going early is cheaper and faster than waiting.",
        pt: "O mesmo vale se uma lesão antiga voltar. Ir cedo é mais barato e mais rápido do que esperar.",
      },
    ],
  },
  {
    identifier: "progression",
    title: { en: "When to Make It Harder", pt: "Quando Tornar Mais Difícil" },
    paragraphs: [
      {
        en: "Each phase brings the next version of every exercise. Within a phase, when you reach the top of the range in every set with the reserve shown, add a slower lowering (three seconds) or a pause rather than more sets. If a new version is too hard, stay on the previous one for another week: the plan bends, your joints don't.",
        pt: "Cada fase traz a versão seguinte de cada exercício. Dentro de uma fase, quando chegares ao topo do intervalo em todas as séries com a reserva indicada, desce mais devagar (três segundos) ou faz uma pausa, em vez de mais séries. Se uma versão nova for difícil demais, fica na anterior mais uma semana: o plano adapta-se, as articulações não.",
      },
    ],
    sources: ["american-college-of-sports-medicine-2009", "schoenfeld-2017"],
  },
  {
    identifier: "deload",
    title: { en: "Deload Weeks", pt: "Semanas de Descarga" },
    paragraphs: [
      {
        en: "Weeks 5, 10 and 15 keep the same exercises at about 60% of the volume, with one more repetition in reserve. Fitness grows during recovery, not during the work itself; a planned lighter week lets tendons and joints catch up with muscles, which adapt faster.",
        pt: "As semanas 5, 10 e 15 mantêm os mesmos exercícios com cerca de 60% do volume e mais uma repetição de reserva. A forma física cresce durante a recuperação, não durante o esforço; uma semana mais leve planeada deixa tendões e articulações acompanharem os músculos, que se adaptam mais depressa.",
      },
    ],
  },
  {
    identifier: "warm-up",
    title: { en: "Why Warm Up", pt: "Porquê Aquecer" },
    paragraphs: [
      {
        en: "A warm body moves more freely, and warm tendons tolerate load better. Every session's warm-up includes the ankles, knees and hips, because they carry you through everything else; it takes five to eight minutes and should feel easy.",
        pt: "Um corpo quente mexe-se com mais liberdade, e os tendões quentes aguentam melhor a carga. O aquecimento de cada sessão inclui tornozelos, joelhos e ancas, porque te levam por tudo o resto; demora cinco a oito minutos e deve ser fácil.",
      },
    ],
  },
  {
    identifier: "breathing",
    title: { en: "Breathing", pt: "Respiração" },
    paragraphs: [
      {
        en: "Breathe out on the effort (pushing up, pulling in, standing up) and in on the way back. Never hold your breath through a whole set; in holds like planks, keep breathing in short, calm breaths while the stomach stays braced.",
        pt: "Expira no esforço (ao empurrar, ao puxar, ao levantar) e inspira no regresso. Nunca sustenhas a respiração durante uma série inteira; em posições paradas como as pranchas, continua a respirar em respirações curtas e calmas com a barriga firme.",
      },
    ],
  },
  {
    identifier: "running",
    title: { en: "Running Without Getting Hurt", pt: "Correr Sem Te Magoares" },
    paragraphs: [
      {
        en: "Run at a talking pace (effort 3–4 out of 10). Take short, quick steps that land under your body, choose soft surfaces (dirt paths, grass, a track) when you can, and walk the downhills for now.",
        pt: "Corre a ritmo de conversa (esforço 3 a 4 em 10). Dá passos curtos e rápidos que aterram debaixo do corpo, escolhe pisos macios (caminhos de terra, relva, uma pista) quando puderes, e desce a andar por agora.",
      },
      {
        en: "Weekly running never rises more than 10% over the last normal week. It may feel slow for someone who has run before: it is meant to. Muscles and lungs adapt in weeks; tendons and joints take months.",
        pt: "A corrida semanal nunca sobe mais de 10% em relação à última semana normal. Pode parecer lento para quem já correu: é de propósito. Os músculos e os pulmões adaptam-se em semanas; os tendões e as articulações demoram meses.",
      },
    ],
    sources: ["nielsen-2014", "buist-2008"],
  },
  {
    identifier: "pulling-without-a-bar",
    title: { en: "Pulling Without a Bar", pt: "Puxar Sem Barra" },
    paragraphs: [
      {
        en: "Without equipment there is no pull-up, and rows under a table or on a door handle are lighter than gym pulling. The plan makes up for it with slow repetitions, pauses at the top, hard isometric towel pulls, one-arm versions and sets close to failure. It works well for health and posture; for maximal pulling strength a doorway bar would be the one purchase worth making later.",
        pt: "Sem material não há elevações, e as remadas debaixo de uma mesa ou presas a uma porta são mais leves do que puxar no ginásio. O plano compensa com repetições lentas, pausas em cima, isometrias fortes com a toalha, versões a um braço e séries perto da falha. Resulta bem para a saúde e a postura; para a força máxima de puxar, uma barra de porta seria a única compra que valeria a pena mais tarde.",
      },
    ],
    sources: ["schoenfeld-2017"],
  },
  {
    identifier: "rest-day",
    title: { en: "Rest Days", pt: "Dias de Descanso" },
    paragraphs: [
      {
        en: "Sunday is free. An easy walk and a few minutes of gentle mobility help you recover, but nothing is required. If you feel run-down during the week, swapping a session for rest is a good decision, not a failure.",
        pt: "O domingo é livre. Uma caminhada fácil e alguns minutos de mobilidade suave ajudam a recuperar, mas nada é obrigatório. Se te sentires em baixo durante a semana, trocar uma sessão por descanso é uma boa decisão, não uma falha.",
      },
    ],
  },
  {
    identifier: "sleep",
    title: { en: "Sleep", pt: "Sono" },
    paragraphs: [
      {
        en: "Sleeping from 20:00 to 04:00 gives eight hours, inside the seven or more adults need, and keeping the same times every day matters as much as the length. Sleep is when muscles and tendons repair; a short night is a reason to make the next session easier.",
        pt: "Dormir das 20:00 às 04:00 dá oito horas, dentro das sete ou mais de que os adultos precisam, e manter as mesmas horas todos os dias conta tanto como a duração. É durante o sono que músculos e tendões se reparam; uma noite curta é razão para facilitar a sessão seguinte.",
      },
    ],
    sources: ["watson-2015"],
  },
  {
    identifier: "not-medical-advice",
    title: { en: "Not Medical Advice", pt: "Não É Aconselhamento Médico" },
    paragraphs: [
      {
        en: "This plan is general guidance based on published research, not medical advice, and it does not replace a doctor or physiotherapist who has examined you. If you have a health condition, or any doubt, ask one before starting.",
        pt: "Este plano é orientação geral baseada em investigação publicada, não é aconselhamento médico, e não substitui um médico ou fisioterapeuta que te tenha observado. Se tiveres algum problema de saúde, ou alguma dúvida, pergunta a um antes de começar.",
      },
    ],
    sources: ["world-health-organization-2020", "american-college-of-sports-medicine-2011"],
  },
];
