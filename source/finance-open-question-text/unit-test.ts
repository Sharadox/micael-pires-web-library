import { expect, test } from "vitest";
import { openQuestionText } from "@sharadox/micael-pires-web-library/finance-open-question-text";
import type { FinanceOpenQuestion } from "@sharadox/micael-pires-web-library/finance-summary/type";

test("every kind and channel has its title and detail in both languages, naming its asset and place", () => {
  const cases: [Omit<FinanceOpenQuestion, "identifier">, string, string, string, string][] = [
    [
      { kind: "unknown-origin", place: "kraken", asset: "SOL" },
      "SOL From a Place Not in the Record",
      "SOL arrived at Kraken from a place the record doesn't have yet",
      "SOL Vindo de um Local Fora do Registo",
      "SOL chegou à Kraken de um local que o registo ainda não tem",
    ],
    [
      { kind: "unknown-origin", place: "binance", asset: "USDT", channel: "pay" },
      "USDT From a Place Not in the Record",
      "USDT received through Binance Pay from someone or a place not in the record",
      "USDT Vindo de um Local Fora do Registo",
      "USDT recebido através do Binance Pay de alguém ou de um local fora do registo",
    ],
    [
      { kind: "unknown-destination", place: "binance", asset: "USDT" },
      "USDT Sent to a Place Not in the Record",
      "USDT left Binance for a place not in the record",
      "USDT Enviado Para um Local Fora do Registo",
      "USDT saiu da Binance para um local fora do registo",
    ],
    [
      { kind: "unknown-destination", place: "binance", asset: "USDT", channel: "pay" },
      "USDT Sent to a Place Not in the Record",
      "USDT sent through Binance Pay to someone or a place not in the record",
      "USDT Enviado Para um Local Fora do Registo",
      "USDT enviado através do Binance Pay para alguém ou um local fora do registo",
    ],
    [
      { kind: "unknown-destination", place: "binance", asset: "USDT", channel: "merchant-pay" },
      "USDT Sent to a Place Not in the Record",
      "USDT paid to a merchant with Binance Pay",
      "USDT Enviado Para um Local Fora do Registo",
      "USDT pago a um comerciante com o Binance Pay",
    ],
    [
      { kind: "price-unknown", asset: "OLD" },
      "No Price Source for OLD",
      "CoinGecko doesn't list OLD",
      "Sem Fonte de Preço Para OLD",
      "A CoinGecko não lista OLD",
    ],
    [
      { kind: "open-position-value", place: "etoro" },
      "eToro's Open Positions Have No Value Today",
      "eToro's account statement gives what each open position cost",
      "Posições Abertas na eToro Sem Valor Hoje",
      "O extrato da eToro dá o custo de cada posição aberta",
    ],
  ];
  for (const [shape, title, detail, titulo, detalhe] of cases) {
    const question = { identifier: "question", ...shape } as FinanceOpenQuestion;
    expect(openQuestionText(question, "en").title).toBe(title);
    expect(openQuestionText(question, "en").detail).toContain(detail);
    expect(openQuestionText(question, "pt").title).toBe(titulo);
    expect(openQuestionText(question, "pt").detail).toContain(detalhe);
  }
});
