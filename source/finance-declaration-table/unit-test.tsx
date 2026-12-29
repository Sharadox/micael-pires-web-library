import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { FinanceDeclarationTable } from "@sharadox/micael-pires-web-library/finance-declaration-table";
import { SAMPLE_FINANCE_SUMMARY } from "@sharadox/micael-pires-web-library/finance-sample-summary";

beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

const year = (number: number) => SAMPLE_FINANCE_SUMMARY.taxYears.find((each) => each.year === number)!;
const table = (name: string) => screen.getAllByRole("table", { name })[0]!;

test("one row per line: where it goes, what it is, the figures with copy buttons, the sources and the blockers", async () => {
  const writeText = vi.fn(() => Promise.resolve());
  Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
  render(
    <FinanceDeclarationTable locale="en" year={year(2023)} openQuestions={SAMPLE_FINANCE_SUMMARY.openQuestions} />,
  );
  const rows = within(table("Declaration Lines for 2023")).getAllByRole("row").slice(1);
  expect(rows).toHaveLength(4);
  const [row] = rows as [HTMLElement];
  expect(row.textContent).toContain("Annex J");
  expect(row.textContent).toContain("Table 9.4A");
  expect(row.textContent).toContain("Crypto Held Under 365 Days");
  expect(row.textContent).toContain("Accountant to Confirm");
  expect(row.textContent).toContain("Realization Value");
  expect(row.textContent).toContain("€185.20");
  expect(row.textContent).toContain("Crypto sold on Binance less than 365 days after buying it");
  expect(row.textContent).toContain("Binance transaction history export 2023");
  expect(row.textContent).toContain("The record's crypto tax report 2023");
  const link = within(row).getByRole("link", { name: "SOL From a Place Not in the Record" });
  expect(link.getAttribute("href")).toBe("#open-question-sol-origin");
  fireEvent.click(within(row).getByRole("button", { name: "Copy Realization Value" }));
  await vi.waitFor(() => expect(writeText).toHaveBeenCalledWith("185,20"));
});

test("codes, countries, rows to fill, lines still to place, lines without figures, in Portuguese", () => {
  const view = render(
    <FinanceDeclarationTable locale="pt" year={year(2025)} openQuestions={SAMPLE_FINANCE_SUMMARY.openQuestions} />,
  );
  const rows = within(table("Linhas da Declaração de 2025")).getAllByRole("row").slice(1);
  const dividend = rows.find((row) => row.textContent!.includes("Dividendos"))!;
  expect(dividend.textContent).toContain("Código E11");
  expect(dividend.textContent).toContain("País da Fonte 840 (Estados Unidos)");
  expect(dividend.textContent).toContain("Imposto Pago no Estrangeiro");
  expect(dividend.textContent).toContain("Nada");
  const staking = rows.find((row) => row.textContent!.includes("Rendimentos Pagos em Cripto"))!;
  expect(staking.textContent).toContain("Anexo a Confirmar");
  expect(dividend.textContent).toContain("Dividendos pagos através da eToro");
  expect(dividend.textContent).toContain("Extrato de conta da eToro de 2025");
  expect(staking.textContent).toContain("Recompensas de staking recebidas em cripto");
  expect(staking.textContent).toContain("Histórico das carteiras nas blockchains públicas de 2025");
  const account = rows.find((row) => row.textContent!.includes("A sua conta na eToro"))!;
  expect(account.textContent).toContain("Sem valores: só dados.");
  const futures = rows.find((row) => row.textContent!.includes("Resultado de Derivados"))!;
  expect(futures.textContent).toContain("País da Contraparte 372 (Irlanda)");
  expect(futures.textContent).toContain("-48,60");
  expect(futures.textContent).toContain("Resultados de futuros na Kraken este ano");
  expect(futures.textContent).toContain("Histórico de movimentos da Kraken de 2025");
  view.rerender(
    <FinanceDeclarationTable
      locale="en"
      year={{
        ...year(2024),
        declaration: [
          {
            ...year(2024).declaration[0]!,
            entries: 3,
            table: undefined,
            sourceCountry: "999",
            blockedBy: ["gone"],
          } as never,
        ],
      }}
      openQuestions={[]}
    />,
  );
  const [only] = within(table("Declaration Lines for 2024")).getAllByRole("row").slice(1) as [HTMLElement];
  expect(only.textContent).toContain("3 rows, one per sale");
  expect(only.textContent).toContain("Table to Confirm");
  expect(only.textContent).toContain("Source Country 999");
  expect(within(only).getByRole("link", { name: "gone" }).getAttribute("href")).toBe("#open-question-gone");
});

test("in Portuguese, every year's lines, sources and blockers are in Portuguese", () => {
  for (const each of SAMPLE_FINANCE_SUMMARY.taxYears) {
    render(<FinanceDeclarationTable locale="pt" year={each} openQuestions={SAMPLE_FINANCE_SUMMARY.openQuestions} />);
    const text = table(`Linhas da Declaração de ${each.year}`).textContent!;
    for (const english of [" the ", " sold ", "account", "statement", "ledger", "export", " paid ", "Your "]) {
      expect(text, `${each.year}: ${english}`).not.toContain(english);
    }
    cleanup();
  }
});
