import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { FinanceQuestionList } from "@sharadox/micael-pires-web-library/finance-question-list";
import { SAMPLE_FINANCE_SUMMARY } from "@sharadox/micael-pires-web-library/finance-sample-summary";

afterEach(cleanup);

test("one card per question, with what the record knows of it", () => {
  render(<FinanceQuestionList locale="en" summary={SAMPLE_FINANCE_SUMMARY} />);
  const flow = screen
    .getByRole("heading", { name: "USDT Sent to a Place Not in the Record" })
    .closest("[data-card]") as HTMLElement;
  expect(within(flow).getByText(/USDT left Binance for a place not in the record/)).toBeTruthy();
  expect(within(flow).getByText("Mar 14, 2022")).toBeTruthy();
  expect(within(flow).getByText("420")).toBeTruthy();
  expect(within(flow).getByText("€382.00")).toBeTruthy();
  const positions = screen.getByRole("heading", { name: "eToro's Open Positions Have No Value Today" });
  expect(within(positions.closest("[data-card]") as HTMLElement).queryByText("Date")).toBeNull();
});

test("in Portuguese, every title and detail is in Portuguese", () => {
  render(<FinanceQuestionList locale="pt" summary={SAMPLE_FINANCE_SUMMARY} />);
  const flow = screen
    .getByRole("heading", { name: "USDT Enviado Para um Local Fora do Registo" })
    .closest("[data-card]") as HTMLElement;
  expect(within(flow).getByText(/USDT saiu da Binance para um local fora do registo/)).toBeTruthy();
  expect(screen.getByRole("heading", { name: "SOL Vindo de um Local Fora do Registo" })).toBeTruthy();
  expect(screen.getByRole("heading", { name: "Posições Abertas na eToro Sem Valor Hoje" })).toBeTruthy();
  expect(document.body.textContent).not.toMatch(/ the | from | record/);
});

test("each question has its own address, for the Taxes section's links to it", () => {
  render(<FinanceQuestionList locale="en" summary={SAMPLE_FINANCE_SUMMARY} />);
  const place = document.getElementById("open-question-sol-origin")!;
  expect(within(place).getByRole("heading", { name: "SOL From a Place Not in the Record" })).toBeTruthy();
});

test("none; and while on its way", () => {
  const view = render(<FinanceQuestionList locale="pt" summary={{ ...SAMPLE_FINANCE_SUMMARY, openQuestions: [] }} />);
  expect(screen.getByText("Sem questões em aberto: o registo resolve tudo.")).toBeTruthy();
  view.rerender(<FinanceQuestionList locale="pt" />);
  expect(screen.getByRole("status")).toBeTruthy();
});
