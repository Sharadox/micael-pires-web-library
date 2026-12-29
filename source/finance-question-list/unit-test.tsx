import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { FinanceQuestionList } from "@sharadox/micael-pires-web-library/finance-question-list";
import { SAMPLE_FINANCE_SUMMARY } from "@sharadox/micael-pires-web-library/finance-sample-summary";

afterEach(cleanup);

test("one card per question, with what the record knows of it", () => {
  render(<FinanceQuestionList locale="en" summary={SAMPLE_FINANCE_SUMMARY} />);
  const flow = screen.getByRole("heading", { name: "An Unknown USDT Flow" }).closest("[data-card]") as HTMLElement;
  expect(within(flow).getByText(/doesn't show where they went/)).toBeTruthy();
  expect(within(flow).getByText("Mar 14, 2022")).toBeTruthy();
  expect(within(flow).getByText("420")).toBeTruthy();
  expect(within(flow).getByText("€382.00")).toBeTruthy();
  const wallet = screen.getByRole("heading", { name: "A Wallet Not in the Record" }).closest("[data-card]")!;
  expect(within(wallet as HTMLElement).queryByText("Date")).toBeNull();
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
