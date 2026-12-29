import { expect, test } from "vitest";
import { sourceDocumentText } from "@sharadox/micael-pires-web-library/finance-source-document-text";
import type { FinanceSourceDocument } from "@sharadox/micael-pires-web-library/finance-summary/type";

test("every kind of document is named in both languages, with its platform and year", () => {
  const cases: [FinanceSourceDocument, string, string][] = [
    [
      { kind: "ledger", place: "kraken", year: 2025 },
      "Kraken ledger 2025",
      "Histórico de movimentos da Kraken de 2025",
    ],
    [
      { kind: "ledger-export", place: "bybit", year: 2022 },
      "Bybit ledger export 2022",
      "Exportação do histórico de movimentos da Bybit de 2022",
    ],
    [
      { kind: "transaction-history", place: "binance", year: 2023 },
      "Binance transaction history export 2023",
      "Exportação do histórico de transações da Binance de 2023",
    ],
    [
      { kind: "account-statement", place: "etoro", year: 2024 },
      "eToro account statement 2024",
      "Extrato de conta da eToro de 2024",
    ],
    [
      { kind: "blockchain-history", year: 2025 },
      "Wallet history from the public blockchains 2025",
      "Histórico das carteiras nas blockchains públicas de 2025",
    ],
    [
      { kind: "manual-entries", year: 2021 },
      "The record's manual entries 2021, with their receipts",
      "Entradas manuais do registo de 2021, com os comprovativos",
    ],
    [
      { kind: "tax-report", year: 2023 },
      "The record's crypto tax report 2023 (record/report/tax-2023.md, one row per sale)",
      "Relatório fiscal de cripto do registo de 2023 (record/report/tax-2023.md, uma linha por venda)",
    ],
  ];
  for (const [document, english, portuguese] of cases) {
    expect(sourceDocumentText(document, "en")).toBe(english);
    expect(sourceDocumentText(document, "pt")).toBe(portuguese);
  }
});
