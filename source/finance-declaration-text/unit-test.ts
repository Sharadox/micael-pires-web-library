import { expect, test } from "vitest";
import { declarationLineText } from "@sharadox/micael-pires-web-library/finance-declaration-text";
import type { FinanceDeclarationLine } from "@sharadox/micael-pires-web-library/finance-summary/type";

const line = (shape: Partial<FinanceDeclarationLine>): FinanceDeclarationLine => ({
  identifier: "line",
  kind: "foreign-account",
  figures: [],
  sourceDocuments: [{ kind: "account-statement", place: "etoro", year: 2024 }],
  blockedBy: [],
  confirm: true,
  ...shape,
});

test("every kind and subject has its sentence in both languages, naming its place", () => {
  const cases: [Partial<FinanceDeclarationLine>, string, string][] = [
    [
      { kind: "crypto-held-long", place: "kraken" },
      "Crypto sold on Kraken after holding it 365 days or more",
      "Cripto vendida na Kraken depois de detida 365 dias ou mais",
    ],
    [
      { kind: "crypto-held-short", place: "binance" },
      "Crypto sold on Binance less than 365 days after buying it",
      "Cripto vendida na Binance menos de 365 dias depois da compra",
    ],
    [
      { kind: "security-sale", place: "etoro", subject: "shares" },
      "Shares sold through eToro",
      "Ações vendidas através da eToro",
    ],
    [
      { kind: "security-sale", place: "etoro", subject: "funds" },
      "ETFs (fund units) sold through eToro",
      "Unidades de participação em fundos (ETF) vendidas através da eToro",
    ],
    [
      { kind: "derivative-result", place: "binance-futures", subject: "futures" },
      "Futures results on Binance Futures this year",
      "Resultados de futuros na Binance Futures este ano",
    ],
    [
      { kind: "derivative-result", place: "etoro", subject: "contracts-for-difference" },
      "CFDs and leveraged or short positions on eToro closed this year",
      "CFD e posições alavancadas ou a descoberto na eToro fechadas este ano",
    ],
    [
      { kind: "derivative-result", place: "etoro", subject: "contract-for-difference-payments" },
      "eToro's payments on CFD positions",
      "Pagamentos da eToro sobre posições em CFD",
    ],
    [{ kind: "dividend", place: "etoro" }, "Dividends paid through eToro", "Dividendos pagos através da eToro"],
    [
      { kind: "crypto-income", subject: "interest" },
      "Interest, vouchers and cashback paid in crypto",
      "Juros, vouchers e cashback pagos em cripto",
    ],
    [
      { kind: "crypto-income", subject: "staking" },
      "Staking rewards received in crypto",
      "Recompensas de staking recebidas em cripto",
    ],
    [
      { kind: "crypto-disposal-unknown" },
      "Crypto left for a place not in the record this year",
      "Saiu cripto para um local fora do registo este ano",
    ],
    [
      { kind: "foreign-account", place: "kraken" },
      "Your Kraken account, an account abroad",
      "A sua conta na Kraken, uma conta no estrangeiro",
    ],
  ];
  for (const [shape, english, portuguese] of cases) {
    expect(declarationLineText(line(shape), "en")).toContain(english);
    expect(declarationLineText(line(shape), "pt")).toContain(portuguese);
    expect(declarationLineText(line(shape), "pt")).not.toMatch(/\{\w+\}/);
  }
});
